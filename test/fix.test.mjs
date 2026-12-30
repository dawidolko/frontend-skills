/*
 * audit --fix: every edit a check proposes is applied to the fixtures of its rule and has to remove the finding without
 * causing another one; the command leaves alone what is not committed, keeps line endings, shows a diff that `git apply`
 * accepts, and reads the size of a picture from its file.
 */
import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import { mkdirSync, readdirSync, readFileSync, symlinkSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { test } from 'node:test'
import { loadRules } from '../cli/lib/catalog.mjs'
import { fingerprint } from '../cli/lib/baseline.mjs'
import { runChecks } from '../engine/core.mjs'
import { kindOf } from '../engine/files.mjs'
import { applyEdits, diffOf, insertAttr, replaceAttr } from '../engine/fix.mjs'
import { imageSize } from '../engine/image-size.mjs'
import { loadChecks, runAudit } from '../engine/index.mjs'
import { CLI, REPO, run, tempDir } from './helpers.mjs'

const rules = loadRules()
const checks = await loadChecks(rules)
const git = (cwd, ...args) =>
  execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@example.com', '-c', 'core.autocrlf=false', ...args], { cwd, encoding: 'utf8' })

function project(files) {
  const root = tempDir()
  for (const [name, text] of Object.entries(files)) {
    mkdirSync(path.dirname(path.join(root, name)), { recursive: true })
    writeFileSync(path.join(root, name), text)
  }
  git(root, 'init', '-q')
  git(root, 'add', '-A')
  git(root, 'commit', '-qm', 'start')
  return root
}
const read = (root, name) => readFileSync(path.join(root, name), 'utf8')
function tally(findings) {
  const all = {}
  for (const f of findings) all[f.id] = (all[f.id] || 0) + 1
  return all
}

function png(width, height) {
  const b = Buffer.alloc(40)
  b.set([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])
  b.writeUInt32BE(13, 8)
  b.write('IHDR', 12)
  b.writeUInt32BE(width, 16)
  b.writeUInt32BE(height, 20)
  return b
}

for (const { rule, impl } of checks.filter((c) => c.impl.fix)) {
  test(`${rule.id}: ${impl.fix === 'edit' ? 'the edit removes the finding and causes no other' : 'proposes something'}`, async () => {
    assert.ok(['edit', 'suggest'].includes(impl.fix))
    if (rule.id === 'perf/img-dimensions') return
    let edited = 0
    let suggested = 0
    for (const name of readdirSync(path.join(rule.dir, 'fixtures')).filter((f) => f.startsWith('bad.') && !f.endsWith('.json'))) {
      const audit = async (text) => {
        const root = tempDir()
        writeFileSync(path.join(root, name), text)
        return (await runAudit({ root, rules, files: [{ path: name, kind: kindOf(name), size: text.length }], stack: new Set(rule.stack) })).findings
      }
      const before = readFileSync(path.join(rule.dir, 'fixtures', name), 'utf8').replace(/\r\n/g, '\n')
      const findings = await audit(before)
      const own = findings.filter((f) => f.id === rule.id)
      suggested += own.filter((f) => f.fix?.suggest).length
      const groups = own.filter((f) => f.fix?.edits).map((f) => ({ finding: f, edits: f.fix.edits }))
      edited += groups.length
      const after = tally(await audit(applyEdits(before, groups).text))
      const was = tally(findings)
      assert.equal(after[rule.id] || 0, was[rule.id] - groups.length, `${name}: ${rule.id} is still there`)
      for (const [id, n] of Object.entries(after)) assert.ok(n <= (was[id] || 0), `${name}: the edit caused ${id}`)
    }
    assert.ok(impl.fix === 'edit' ? edited : suggested && !edited, 'no fixture shows it')
  })
}

test('only checks that say so propose something, and the page of the command names them', () => {
  const page = readFileSync(path.join(REPO, 'docs', 'commands', 'audit.md'), 'utf8')
  for (const { rule, impl } of checks) {
    const source = readFileSync(path.join(rule.dir, 'check.mjs'), 'utf8')
    assert.equal(Boolean(impl.fix), /\b(edits|suggest):/.test(source), rule.id)
    assert.equal(Boolean(impl.fix), page.includes(`\`${rule.id}\``), `docs/commands/audit.md: ${rule.id}`)
  }
})

const PAGE =
  '<!doctype html>\n<html>\n<head>\n<title>Test</title>\n<meta name="description" content="A page for a test of the command">\n<meta name="viewport" content="width=device-width, user-scalable=no">\n</head>\n<body>\n<h1>Test</h1>\n<img src="/a.png" alt="A">\n<img src="b.svg" alt="B">\n<input type="text" name="city" placeholder="City">\n<button onclick="go()">Go</button>\n</body>\n</html>\n'

test('the command fixes committed files, keeps CRLF, and lists what needs a decision', () => {
  const root = project({
    'index.html': PAGE.replace(/\n/g, '\r\n'),
    'public/a.png': png(640, 480),
    'b.svg': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 12"></svg>',
    'a.css': 'img { max-width: 100%; height: auto }'
  })
  const r = run(['audit', '--fix', '--lang', 'pl', '--no-report', '--cwd', root])
  const text = read(root, 'index.html')
  assert.match(text, /<html lang="pl">/)
  assert.match(text, /content="width=device-width"/)
  assert.match(text, /<img width="640" height="480" src="\/a\.png"/)
  assert.match(text, /<img width="24" height="12" src="b\.svg"/)
  assert.match(text, /<button type="button" onclick/)
  assert.doesNotMatch(text, /(^|[^\r])\n/)
  assert.match(r.stdout, /Fixed 5 findings in 1 file/)
  assert.match(r.stdout, /Your decision:\n.*index\.html:12 {2}a11y\/input-label .*City/)
  const again = JSON.parse(run(['audit', '--fix', '--force', '--json', '--no-report', '--cwd', root]).stdout)
  assert.deepEqual(again.fix.fixed, [])
})

test('--dry-run writes nothing and prints a patch that git accepts', () => {
  const root = project({ 'index.html': PAGE, 'x.test.js': 'test.only("a", () => {})\n' })
  const r = run(['audit', '--fix', '--dry-run', '--lang', 'en', '--no-report', '--cwd', root])
  assert.equal(read(root, 'index.html'), PAGE)
  const patch = r.stdout.slice(0, r.stdout.indexOf('Would fix'))
  assert.equal(spawnSync('git', ['apply', '-p0', '--unidiff-zero'], { cwd: root, input: patch }).status, 0, patch)
  run(['audit', '--fix', '--lang', 'en', '--no-report', '--cwd', project({ 'index.html': PAGE })])
  assert.match(read(root, 'index.html'), /<html lang="en">/)
})

test('a file with uncommitted changes, a project without git and a link are left alone', () => {
  const root = project({ 'a.html': PAGE, 'b.html': PAGE })
  writeFileSync(path.join(root, 'a.html'), `${PAGE}<!-- mine -->\n`)
  writeFileSync(path.join(root, 'c.html'), PAGE)
  if (process.platform !== 'win32') symlinkSync('b.html', path.join(root, 'd.html'))
  const out = JSON.parse(run(['audit', '--fix', '--json', '--no-report', '--cwd', root]).stdout).fix
  assert.deepEqual(
    out.leftAlone.map((b) => b.file).filter((f) => f !== 'd.html'),
    ['a.html', 'c.html']
  )
  assert.doesNotMatch(read(root, 'a.html'), /type="button"/)
  assert.match(read(root, 'b.html'), /type="button"/)
  run(['audit', '--fix', '--force', '--no-report', '--cwd', root])
  assert.match(read(root, 'a.html'), /type="button"/)
  const bare = tempDir()
  writeFileSync(path.join(bare, 'a.html'), PAGE)
  assert.match(run(['audit', '--fix', '--no-report', '--cwd', bare]).stdout, /no git history/)
  assert.equal(read(bare, 'a.html'), PAGE)
})

test('a file that is not UTF-8 or mixes line endings is not rewritten', () => {
  const latin = Buffer.concat([Buffer.from('<p>caf'), Buffer.from([0xe9]), Buffer.from('</p><button onclick="a()">A</button>\n')])
  const root = project({ 'a.html': latin, 'b.html': '<p>a</p>\r\n<button onclick="a()">A</button>\n' })
  const out = JSON.parse(run(['audit', '--fix', '--json', '--no-report', '--cwd', root]).stdout).fix
  assert.deepEqual(
    out.leftAlone.map((b) => b.why),
    ['not in UTF-8', 'mixed line endings']
  )
  assert.ok(readFileSync(path.join(root, 'a.html')).equals(latin))
})

test('the options are refused where they make no sense', () => {
  for (const args of [
    ['--dry-run'],
    ['--force'],
    ['--lang', 'pl'],
    ['--fix', '--lang', 'x"y'],
    ['--fix', '--url', 'http://127.0.0.1:1'],
    ['--fix', '--update-baseline']
  ])
    assert.equal(run(['audit', ...args, '--cwd', tempDir()]).code, 2, args.join(' '))
})

test('edits that overlap wait for the next run, and the same edit counts once', () => {
  const r = applyEdits('abcdef', [
    { edits: [{ start: 1, end: 3, text: 'X' }] },
    { edits: [{ start: 1, end: 3, text: 'X' }] },
    { edits: [{ start: 2, end: 4, text: 'Y' }] }
  ])
  assert.deepEqual([r.text, r.done.length, r.skipped.length], ['aXdef', 2, 1])
  assert.deepEqual(diffOf('a\nb\nc\nd\ne', [{ start: 4, end: 4, text: 'x\n' }], 1), ['@@ -2,3 +2,4 @@', ' b', '-c', '+x', '+c', ' d'])
})

test('the size of a picture comes from its file', () => {
  assert.deepEqual(imageSize(new Uint8Array(png(800, 600))), { width: 800, height: 600 })
  const gif = new Uint8Array(40)
  gif.set([...'GIF89a'].map((c) => c.charCodeAt(0)))
  gif.set([10, 1, 20, 0], 6)
  assert.deepEqual(imageSize(gif), { width: 266, height: 20 })
  const jpeg = new Uint8Array(40)
  jpeg.set([0xff, 0xd8, 0xff, 0xe0, 0, 4, 0, 0, 0xff, 0xc0, 0, 11, 8, 1, 0, 2, 0])
  assert.deepEqual(imageSize(jpeg), { width: 512, height: 256 })
  assert.equal(imageSize(new Uint8Array(40)), null)
  assert.equal(imageSize(new Uint8Array(3)), null)
})

test('a value from the page cannot leave the attribute it is written into', () => {
  const a = { start: 0, end: 5 }
  const el = { index: 0, rawName: 'meta' }
  assert.equal(replaceAttr(a, 'content', 'a" onload="x&y').text, 'content="a&quot; onload=&quot;x&amp;y"')
  assert.equal(insertAttr(el, { width: 3, title: '"><b {{x}}' }).text, ' width="3" title="&quot;&gt;&lt;b &#123;&#123;x&#125;&#125;"')
  assert.equal(insertAttr(el, { crossorigin: true }).text, ' crossorigin')
  for (const { rule } of checks.filter((c) => c.impl.fix)) {
    const source = readFileSync(path.join(rule.dir, 'check.mjs'), 'utf8')
    assert.doesNotMatch(source, /(insert|replace)Attr\([^)]*`/, `${rule.id} builds an attribute by hand`)
  }
})

test('the viewport is edited only when what stays is a plain viewport; anything else is a suggestion', () => {
  const tag = (attribute) => `<meta name="viewport" ${attribute}>`
  const cases = {
    [tag(`content='width=device-width, user-scalable=no, x=" onload="alert(1)'`)]: null,
    [tag(`content='width=device-width" autofocus="1, user-scalable=no'`)]: null,
    [tag('content="width=device-width, user-scalable=no, theme=dark"')]: null,
    [tag('content="user-scalable=no"')]: null,
    [tag('content="width=device-width, initial-scale=1&amp;, user-scalable=no"')]: null,
    [tag(`content='width=device-width; initial-scale=1.0; maximum-scale=1.0; viewport-fit=cover'`)]: tag(
      'content="width=device-width, initial-scale=1.0, viewport-fit=cover"'
    )
  }
  for (const [before, after] of Object.entries(cases)) {
    const root = project({ 'a.html': `<!doctype html>\n<html lang="en"><head><title>T</title>${before}</head><body></body></html>\n` })
    const { fix } = JSON.parse(run(['audit', '--fix', '--json', '--no-report', '--cwd', root]).stdout)
    assert.ok(read(root, 'a.html').includes(after ?? before), before)
    assert.equal(
      fix.suggestions.some((s) => s.id === 'a11y/zoom-not-blocked'),
      !after,
      before
    )
  }
})

test('styles built to be slow do not hold up the audit', () => {
  const hostile = {
    'a selector list without an end': 'img,'.repeat(262144),
    'spaces before a block that never comes': `img${' '.repeat(1048576)}`,
    'the same rule without height': 'img{color:red}'.repeat(74899),
    'blocks in blocks without an end': '{'.repeat(1048576),
    'blocks in blocks with a name': 'a{'.repeat(524288)
  }
  for (const [name, css] of Object.entries(hostile)) {
    const root = tempDir()
    writeFileSync(path.join(root, 'a.png'), png(4, 3))
    writeFileSync(path.join(root, 'a.css'), css)
    writeFileSync(path.join(root, 'a.html'), '<!doctype html>\n<html lang="en"><body><img src="a.png" alt="A"></body></html>\n')
    const r = spawnSync(process.execPath, [CLI, 'audit', 'a.html', '--json', '--no-report', '--cwd', root], { encoding: 'utf8', timeout: 10000 })
    assert.equal(r.signal, null, `${name}: more than 10 seconds`)
    assert.ok(JSON.parse(r.stdout).rules['perf/img-dimensions'], name)
  }
})

test('a page built to be slow does not hold up the audit either', () => {
  for (const part of ['<!--', '<svg>', '<a href=x>', '<b><!-- x -->', '<li><p>']) {
    const root = tempDir()
    writeFileSync(path.join(root, 'a.html'), part.repeat(Math.floor(524288 / part.length)))
    const r = spawnSync(process.execPath, [CLI, 'audit', '--json', '--no-report', '--cwd', root], { encoding: 'utf8', timeout: 20000, maxBuffer: 1e9 })
    assert.equal(r.signal, null, `${part}: more than 20 seconds`)
    assert.doesNotMatch(r.stdout, /check-error/)
  }
})

test('code nested too deeply is named once, fails the gate, and the other rules still run', () => {
  const root = tempDir()
  writeFileSync(path.join(root, 'package.json'), '{"dependencies":{"react":"19.0.0"}}')
  writeFileSync(path.join(root, 'a.tsx'), `${'`${'.repeat(100000)}`)
  writeFileSync(path.join(root, 'b.html'), `<!doctype html><html><head><title>A</title></head><body>${'<div>'.repeat(9000)}<img src="a.png"></body></html>`)
  const r = run(['audit', '--json', '--no-report', '--cwd', root])
  const out = JSON.parse(r.stdout)
  assert.deepEqual(out.rules['tooling/check-error'].at, ['a.tsx:1'])
  assert.equal(out.rules['tooling/check-error'].s, 'critical')
  assert.match(out.rules['tooling/check-error'].fix, /^Not checked by \d+ rules?: /)
  assert.equal(r.code, 1)
  assert.ok(out.rules['a11y/img-alt'])
})

const unread = `const a = 1\n${'`${'.repeat(100000)}`

test('an unchecked file stays in the result when only changed lines count', () => {
  const root = project({ 'a.tsx': 'const a = 1\n' })
  writeFileSync(path.join(root, 'a.tsx'), unread)
  const r = run(['audit', '--json', '--no-report', '--lines', '--cwd', root])
  assert.deepEqual(Object.keys(JSON.parse(r.stdout).rules), ['tooling/check-error'])
  assert.equal(r.code, 1)
})

test('the baseline neither records nor hides an unchecked file', () => {
  const root = project({ 'a.tsx': unread })
  run(['audit', '--update-baseline', '--no-report', '--cwd', root])
  const file = path.join(root, '.frontend-skills/baseline.json')
  const recorded = JSON.parse(readFileSync(file, 'utf8'))
  assert.equal(recorded.findings['tooling/check-error'], undefined)
  const { print } = fingerprint({ id: 'tooling/check-error', file: 'a.tsx', line: 1 }, () => unread)
  writeFileSync(file, JSON.stringify({ ...recorded, findings: { 'tooling/check-error': { 'a.tsx': { [print]: 9 } } } }))
  const r = run(['audit', '--json', '--no-report', '--cwd', root])
  assert.ok(JSON.parse(r.stdout).rules['tooling/check-error'])
  assert.equal(r.code, 1)
})

test('no text of a file can switch the audit off for the rest of it', () => {
  const root = project({
    'a.html':
      '<!doctype html>\n<html lang="en"><head><title>A</title></head><body><a href="/a">&#1114112;</a><a href="/b">&#99999999999999999999999;</a><img src="a.png"></body></html>\n'
  })
  const out = JSON.parse(run(['audit', '--json', '--no-report', '--cwd', root]).stdout)
  assert.equal(out.rules['tooling/check-error'], undefined)
  assert.ok(out.rules['a11y/img-alt'])
})

test('a check that throws does not stop the others, and what was not checked fails the gate', () => {
  const rule = (id) => ({ rule: { id, severity: 'minor', applies: ['css'], stack: [], requires: [], title: id } })
  const seen = []
  const checks = [
    { ...rule('t/range'), impl: { check: () => 'a'.repeat(-1) } },
    { ...rule('t/after'), impl: { check: (ctx) => seen.push(ctx.path) } }
  ]
  const found = runChecks({ files: [{ path: 'a.css', kind: 'css', size: 1 }], read: () => 'a{}', checks })
  assert.equal(seen.length, 1)
  assert.deepEqual(
    found.map((f) => [f.id, f.severity]),
    [['tooling/check-error', 'critical']]
  )
  assert.match(found[0].message, /^t\/range failed: /)
})

test('a picture gets its size only where the styles keep its shape', () => {
  const auto = 'height:auto'
  const cases = {
    [`img{max-width:100%;${auto}}`]: true,
    'video, img, svg { HEIGHT : AUTO }': true,
    [`@layer base { img { ${auto} } }`]: true,
    [`/* img{${auto}} */ img { height: 10px }`]: false,
    [`.card img { ${auto} }`]: false,
    [`.card { img { ${auto} } }`]: false,
    [`@media print { img { ${auto} } }`]: false,
    [`a::before{content:"img{${auto}}"}`]: false
  }
  for (const [css, fits] of Object.entries(cases)) {
    const root = project({
      'a.png': png(4, 3),
      'a.html': `<!doctype html>\n<html lang="en"><style>${css}</style><body><img src="a.png" alt="A"></body></html>\n`
    })
    run(['audit', '--fix', '--no-report', '--cwd', root])
    assert.equal(/width="4" height="3"/.test(read(root, 'a.html')), fits, css)
  }
})
