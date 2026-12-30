/*
 * The MCP server: the protocol in both its forms (requests that carry their version, and the older initialize), the five
 * tools against a real fixture project, and what it must never do: write a file, read outside the project, or put
 * anything but messages on standard output. Then the two other ways into other tools: the plugin marketplace, whose
 * plugins must hold every skill exactly once, and the script of the GitHub Action, run as the runner would.
 */
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import path from 'node:path'
import { test } from 'node:test'
import { loadSkills } from '../cli/lib/catalog.mjs'
import { problemWith, server } from '../cli/lib/mcp.mjs'
import { toolsFor } from '../cli/lib/mcp-tools.mjs'
import { CLI, copyFixture, REPO, snapshot, tempDir } from './helpers.mjs'

const VERSION = 'io.modelcontextprotocol/protocolVersion'
const modern = {
  [VERSION]: '2026-07-28',
  'io.modelcontextprotocol/clientInfo': { name: 'test', version: '1' },
  'io.modelcontextprotocol/clientCapabilities': {}
}

function talk(lines, { cwd = REPO, args = [], env = {} } = {}) {
  const input = `${lines.map((l) => (typeof l === 'string' ? l : JSON.stringify(l))).join('\n')}\n`
  const r = spawnSync(process.execPath, [CLI, 'mcp', ...args], { cwd, input, encoding: 'utf8', env: { ...process.env, CLAUDE_PROJECT_DIR: '', ...env } })
  const replies = r.stdout.split('\n').filter(Boolean)
  return { code: r.status, stderr: r.stderr, replies: replies.map((l) => JSON.parse(l)) }
}

const client = (root) => {
  const handle = server({ name: 't', version: '1', instructions: 'i', tools: toolsFor(root) })
  return async (name, args) => (await handle({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: args } })).result
}

test('an older client opens with initialize, lists the tools and calls one', () => {
  const { code, stderr, replies } = talk([
    { jsonrpc: '2.0', id: 0, method: 'initialize', params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 't', version: '1' } } },
    { jsonrpc: '2.0', method: 'notifications/initialized' },
    { jsonrpc: '2.0', id: 'a', method: 'ping' },
    { jsonrpc: '2.0', id: 2, method: 'tools/list' },
    { jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name: 'contrast', arguments: { text: '#777', background: '#fff' } } }
  ])
  assert.equal(code, 0)
  assert.equal(stderr, '')
  assert.deepEqual(
    replies.map((r) => r.id),
    [0, 'a', 2, 3]
  )
  assert.equal(replies[0].result.protocolVersion, '2025-06-18')
  assert.equal(replies[0].result.serverInfo.name, 'frontend-skills')
  assert.deepEqual(replies[1].result, {})
  assert.deepEqual(
    replies[2].result.tools.map((t) => t.name),
    ['search', 'explain', 'audit', 'contrast', 'design']
  )
  for (const t of replies[2].result.tools) {
    assert.equal(t.annotations.readOnlyHint, true)
    assert.equal(t.run, undefined)
  }
  assert.equal(replies[2].result.resultType, undefined)
  assert.match(replies[3].result.content[0].text, /4\.47:1/)
})

test('an unknown older version is answered with the newest one of that form', () => {
  const [reply] = talk([{ jsonrpc: '2.0', id: 0, method: 'initialize', params: { protocolVersion: '1999-01-01' } }]).replies
  assert.equal(reply.result.protocolVersion, '2025-11-25')
})

test('a current client needs no handshake; each result is complete and names the server', () => {
  const { replies } = talk([
    { jsonrpc: '2.0', id: 1, method: 'server/discover', params: { _meta: modern } },
    { jsonrpc: '2.0', id: 2, method: 'tools/list', params: { _meta: modern } },
    { jsonrpc: '2.0', id: 3, method: 'tools/call', params: { _meta: modern, name: 'explain', arguments: { id: 'img-alt' } } },
    { jsonrpc: '2.0', id: 4, method: 'tools/list', params: { _meta: { ...modern, [VERSION]: '2031-01-01' } } },
    { jsonrpc: '2.0', id: 5, method: 'initialize', params: { _meta: modern } }
  ])
  assert.deepEqual(replies[0].result.supportedVersions, ['2026-07-28'])
  for (const r of replies.slice(0, 3)) {
    assert.equal(r.result.resultType, 'complete')
    assert.equal(r.result._meta['io.modelcontextprotocol/serverInfo'].name, 'frontend-skills')
  }
  for (const r of replies.slice(0, 2)) assert.ok(r.result.ttlMs > 0 && r.result.cacheScope === 'public')
  assert.equal(replies[2].result.isError, true)
  assert.match(replies[2].result.content[0].text, /did you mean a11y\/img-alt/)
  assert.equal(replies[3].error.code, -32022)
  assert.deepEqual(replies[3].error.data, { supported: ['2026-07-28'], requested: '2031-01-01' })
  assert.equal(replies[4].error.code, -32601)
})

test('broken input gets an error and the server goes on', () => {
  const { code, replies } = talk([
    '{"jsonrpc":',
    '',
    '42',
    'null',
    { jsonrpc: '1.0', id: 1, method: 'ping' },
    { jsonrpc: '2.0', id: 2 },
    { jsonrpc: '2.0', id: 3, method: 'tools/call', params: [] },
    { jsonrpc: '2.0', id: 4, method: 'tools/call', params: { name: 'toString' } },
    { jsonrpc: '2.0', id: 5, method: 'resources/list' },
    { jsonrpc: '2.0', id: 6, result: {} },
    [
      { jsonrpc: '2.0', id: 7, method: 'ping' },
      { jsonrpc: '2.0', method: 'notifications/cancelled' }
    ]
  ])
  assert.equal(code, 0)
  const codes = replies.slice(0, -1).map((r) => r.error.code)
  assert.deepEqual(codes, [-32700, -32600, -32600, -32600, -32600, -32602, -32602, -32601])
  assert.deepEqual(replies.at(-1), [{ jsonrpc: '2.0', id: 7, result: {} }])
})

test('arguments are checked against the schema of the tool, in words an agent can act on', async () => {
  const call = client(copyFixture('plain html site'))
  const wrong = [
    ['search', {}, /query is missing/],
    ['search', { query: 7 }, /query must be of type string/],
    ['search', { query: 'x'.repeat(301) }, /longer than 300/],
    ['search', { query: 'focus', limit: 1.5 }, /limit must be of type integer/],
    ['search', { query: 'focus', limit: 0 }, /at least 1/],
    ['search', { query: 'focus', part: 'web' }, /must be one of all, rules, skills, library/],
    ['search', { query: 'focus', __proto__x: 1 }, /no argument "__proto__x"; known: query, part, limit/],
    ['contrast', { text: 'blurple', background: '#fff' }, /"blurple" is not a colour/],
    ['design', { brief: 'a shop', files: ['../x'] }, /files\[0\] must be one of DESIGN\.md/],
    ['design', { brief: 'a shop', palette: 'nope' }, /nope/],
    ['audit', { code: '<p>', path: 'x' }, /either code with kind, or path/],
    ['audit', { code: '<p>' }, /Say what the code is with kind: html, css/]
  ]
  for (const [name, args, message] of wrong) {
    const res = await call(name, args)
    assert.equal(res.isError, true, `${name} ${JSON.stringify(args)}`)
    assert.match(res.content[0].text, message)
  }
  assert.equal(problemWith({ type: 'number' }, 3), null)
})

test('search and explain lead from words to a rule, a skill and a palette', async () => {
  const call = client(copyFixture('plain html site'))
  const hits = (await call('search', { query: 'alt text', limit: 3 })).content[0].text
  assert.match(hits, /a11y\/img-alt/)
  assert.match(hits, /\d+ more\./)
  assert.match((await call('explain', { id: 'a11y/img-alt' })).content[0].text, /Why\n[\s\S]+Fix\n[\s\S]+Sources\n/)
  assert.match((await call('explain', { id: 'fe-forms' })).content[0].text, /Rules\n- /)
  assert.match((await call('search', { query: 'palette', part: 'library' })).content[0].text, /^palette +palette\//)
  assert.equal((await call('search', { query: 'zzzz' })).content[0].text, 'Nothing found. Try fewer or other words.')
})

test('audit reads the project, a part of it or a snippet, and changes nothing', async () => {
  const root = copyFixture('plain html site')
  const before = snapshot(root)
  const call = client(root)
  const whole = (await call('audit', {})).content[0].text
  assert.match(whole, /files read, \d+ rules run: \d+ critical/)
  assert.match(whole, /fix: /)
  const [file] = Object.keys(before).filter((f) => f.endsWith('.html'))
  assert.match((await call('audit', { path: file })).content[0].text, /^1 file read/)
  assert.match((await call('audit', { path: path.join(root, file) })).content[0].text, /^1 file read/)
  assert.match((await call('audit', { path: 'missing' })).content[0].text, /no file the audit reads/)
  const snippet = (await call('audit', { code: '<p>\n<img src="a.png"></p>', kind: 'html' })).content[0].text
  assert.match(snippet, /a11y\/img-alt \(critical, 1×\)[\s\S]+at: line:2/)
  assert.deepEqual(snapshot(root), before)
})

test('audit stays inside the project and refuses a home folder', async () => {
  const call = client(copyFixture('plain html site'))
  for (const outside of ['..', '../other', '/etc', 'a/../../b']) {
    const res = await call('audit', { path: outside })
    assert.equal(res.isError, true, outside)
    assert.match(res.content[0].text, /outside the project/)
  }
  const home = await client(homedir())('audit', {})
  assert.equal(home.isError, true)
  assert.match(home.content[0].text, /--cwd/)
})

test('design returns the text of the files that were asked for and writes nothing', async () => {
  const root = copyFixture('react-vite')
  const before = snapshot(root)
  const call = client(root)
  const brief = 'clinic booking, calm, for older people'
  const short = (await call('design', { brief })).content[0].text
  assert.match(short, /===== DESIGN\.md =====/)
  assert.match(short, /===== tokens\.css =====/)
  assert.match(short, /Not shown: components\.css, theme\.css, tokens\.json, preview\.html, components\.tsx/)
  const one = (await call('design', { brief, files: ['components.tsx'], pick: 2 })).content[0].text
  assert.match(one, /===== components\.tsx =====/)
  assert.doesNotMatch(one, /===== DESIGN\.md/)
  assert.deepEqual(snapshot(root), before)
})

test('the project is --cwd, then the folder Claude Code names, then the working folder', () => {
  const root = copyFixture('plain html site')
  const ask = [{ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'audit', arguments: { path: '../x' } } }]
  const text = (options) => talk(ask, options).replies[0].result.content[0].text
  assert.ok(text({ args: ['--cwd', root] }).includes(root))
  assert.ok(text({ env: { CLAUDE_PROJECT_DIR: root } }).includes(root))
  assert.ok(text({}).includes(REPO))
})

test('control characters of a project do not reach the agent', async () => {
  const root = tempDir()
  writeFileSync(path.join(root, 'package.json'), '{}')
  const res = await client(root)('audit', { path: '../\u001b]0;x\u0007' })
  assert.doesNotMatch(res.content[0].text, /[^\P{Cc}\n\t]/u)
})

test('the plugins of the marketplace hold every skill once, and only folders that exist', () => {
  const { plugins } = JSON.parse(readFileSync(path.join(REPO, '.claude-plugin', 'marketplace.json'), 'utf8'))
  const skills = loadSkills().map((s) => path.relative(REPO, s.dir).split(path.sep).join('/'))
  const held = plugins.flatMap((p) =>
    p.skills.flatMap((given) => {
      assert.match(given, /^\.\/skills\/.+\/$/)
      const dir = given.slice(2, -1)
      const inside = skills.filter((s) => s === dir || path.posix.dirname(s) === dir)
      assert.ok(inside.length, `${p.name}: ${given} holds no skill`)
      return inside
    })
  )
  assert.deepEqual([...held].sort(), [...skills].sort())
  const [core] = plugins
  const [, file] = /^\$\{CLAUDE_PLUGIN_ROOT\}\/(.+)$/.exec(core.mcpServers['frontend-skills'].args[0])
  assert.ok(existsSync(path.join(REPO, file)))
})

test('the command that design suggests holds nothing of the brief', () => {
  const tools = toolsFor(copyFixture('plain html site'))
  const text = tools.find((t) => t.name === 'design').run({ brief: "clinic $(touch pwned) `touch pwned` ' calm" })
  const line = text.split('\n').find((l) => l.includes('npx github:dawidolko/frontend-skills design'))
  assert.ok(line)
  assert.doesNotMatch(line, /\$|`|touch|clinic/)
})

test('the script of the GitHub Action writes SARIF, the summary and the output, and keeps the exit code', { skip: process.platform === 'win32' }, () => {
  const yaml = readFileSync(path.join(REPO, 'action.yml'), 'utf8')
  const script = /\n {6}run: \|\n([\s\S]+)$/.exec(yaml)[1].replace(/^ {8}/gm, '')
  assert.doesNotMatch(script, /\$\{\{/)
  const root = copyFixture('plain html site')
  const out = tempDir()
  const files = { GITHUB_STEP_SUMMARY: path.join(out, 'summary.md'), GITHUB_OUTPUT: path.join(out, 'output') }
  const go = (env) => {
    for (const f of Object.values(files)) writeFileSync(f, '')
    return spawnSync('bash', ['--noprofile', '--norc', '-eo', 'pipefail', '-c', script], {
      cwd: root,
      encoding: 'utf8',
      env: { ...process.env, ...files, TOOL: REPO, RUNNER_TEMP: out, ONLY: '', BASE: '', FAIL_ON: 'serious', ...env }
    })
  }
  assert.equal(go({}).status, 1)
  const sarifOf = () => /^sarif<<(end-[\w-]+)\n(.+)\n\1\n$/.exec(readFileSync(files.GITHUB_OUTPUT, 'utf8'))[2]
  assert.equal(JSON.parse(readFileSync(sarifOf(), 'utf8')).version, '2.1.0')
  assert.ok(path.isAbsolute(sarifOf()) && !sarifOf().startsWith(root))
  assert.ok(!existsSync(path.join(root, 'frontend-skills.sarif')))
  assert.match(readFileSync(files.GITHUB_STEP_SUMMARY, 'utf8'), /^# Front-end report/)
  assert.ok(!existsSync(path.join(root, 'frontend-report.md')))
  assert.equal(go({ FAIL_ON: 'none', ONLY: '$(touch pwned)' }).status, 0)
  assert.ok(!existsSync(path.join(root, 'pwned')))
  assert.equal(go({ FAIL_ON: 'wrong' }).status, 2)
})
