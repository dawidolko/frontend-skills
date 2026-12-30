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
import { kindOf } from '../engine/files.mjs'
import { applyEdits, diffOf } from '../engine/fix.mjs'
import { imageSize } from '../engine/image-size.mjs'
import { loadChecks, runAudit } from '../engine/index.mjs'
import { REPO, run, tempDir } from './helpers.mjs'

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
