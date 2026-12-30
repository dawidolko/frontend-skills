/*
 * The options that let an existing project adopt the audit: --lines (only findings on lines changed against a git
 * ref, counted from where the branch left it), the baseline (known findings stay out, survive moved lines, come back
 * when their line is edited) and --sarif. Every test runs the real command on a copy of a fixture project.
 */
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { test } from 'node:test'
import { loadRules } from '../cli/lib/catalog.mjs'
import { runAudit } from '../engine/index.mjs'
import { copyFixture, run, tempDir } from './helpers.mjs'

const json = (r) => JSON.parse(r.stdout)
const gitIn =
  (cwd) =>
  (...args) =>
    execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@example.com', '-c', 'init.defaultBranch=main', ...args], { cwd, stdio: 'ignore' })
const edit = (file, change) => writeFileSync(file, change(readFileSync(file, 'utf8')))

test('--lines reports only findings on added or edited lines', () => {
  const root = copyFixture('react-vite')
  const git = gitIn(root)
  git('init', '-q')
  git('add', '.')
  git('commit', '-qm', 'base')
  const css = path.join(root, 'src/app.css')
  edit(css, (t) => `/* moved */\n${t}\n.x:focus { outline: 0; }\n`)
  const lines = readFileSync(css, 'utf8').split('\n')
  const added = lines.findIndex((l) => l.startsWith('.x:focus')) + 1
  const byFile = json(run(['audit', '--cwd', root, '--json', '--changed', '--no-report']))
  assert.equal(byFile.rules['a11y/focus-visible'].at.length, 2, 'the whole changed file')
  const byLine = json(run(['audit', '--cwd', root, '--json', '--lines', '--no-report']))
  assert.deepEqual(Object.keys(byLine.rules), ['a11y/focus-visible'])
  assert.deepEqual(byLine.rules['a11y/focus-visible'].at, [`src/app.css:${added}`])
  writeFileSync(path.join(root, 'src', 'new file.html'), '<img src="a.png">\n')
  const untracked = json(run(['audit', '--cwd', root, '--json', '--lines', '--no-report']))
  assert.deepEqual(untracked.rules['a11y/img-alt'].at, ['src/new file.html:1'], 'every line of a new file counts')
})

test('--lines --base compares with the point where the branch left the base', () => {
  const root = copyFixture('react-vite')
  const git = gitIn(root)
  git('init', '-q')
  git('add', '.')
  git('commit', '-qm', 'base')
  git('checkout', '-qb', 'feature')
  edit(path.join(root, 'src/app.css'), (t) => `${t}\n.mine:focus { outline: 0; }\n`)
  git('commit', '-qam', 'mine')
  git('checkout', '-q', 'main')
  edit(path.join(root, 'index.html'), (t) => t.replace('</body>', '</body>\n<!-- later on main -->'))
  git('commit', '-qam', 'theirs')
  git('checkout', '-q', 'feature')
  const got = json(run(['audit', '--cwd', root, '--json', '--lines', '--base', 'main', '--no-report']))
  assert.deepEqual(Object.keys(got.rules), ['a11y/focus-visible'])
  assert.equal(got.rules['a11y/focus-visible'].at.length, 1)
  const summary = run(['audit', '--cwd', root, '--changed', '--base', 'main', '--no-report']).stdout
  assert.match(summary, /^1 file,/, "main's own later change is not this branch's")
})

test('a baseline keeps known findings out until their line is edited', () => {
  const root = copyFixture('react-vite')
  const before = json(run(['audit', '--cwd', root, '--json', '--no-report']))
  const total = Object.values(before.rules).reduce((n, r) => n + r.at.length, 0)
  const rec = run(['audit', '--cwd', root, '--update-baseline'])
  assert.equal(rec.code, 0, rec.stderr)
  assert.match(rec.stdout, new RegExp(`Recorded ${total} finding`))
  assert.ok(existsSync(path.join(root, '.frontend-skills/baseline.json')))
  const quiet = run(['audit', '--cwd', root, '--json', '--no-report'])
  assert.equal(quiet.code, 0)
  assert.deepEqual(json(quiet).rules, {})
  assert.deepEqual(json(quiet).baseline, { known: total, gone: 0 })

  const app = path.join(root, 'src/App.tsx')
  edit(app, (t) => `// a new first line moves everything down\n${t}`)
  assert.deepEqual(json(run(['audit', '--cwd', root, '--json', '--no-report'])).rules, {}, 'moved lines stay known')

  edit(app, (t) => t.replace('<img src="/hero.jpg" />', '<img src="/hero-2.jpg" />'))
  const edited = run(['audit', '--cwd', root, '--json', '--no-report'])
  assert.equal(edited.code, 1, 'an edited line is a new finding')
  assert.ok(json(edited).rules['a11y/img-alt'])
  assert.ok(json(edited).baseline.gone > 0)

  assert.equal(run(['audit', '--cwd', root, '--no-baseline', '--no-report']).code, 1)
  assert.match(run(['audit', '--cwd', root, '--no-report']).stdout, /Baseline: \d+ known finding\(s\) left out/)
  assert.equal(run(['audit', 'src', '--cwd', root, '--update-baseline']).code, 2, 'a partial run cannot rewrite the baseline')
  writeFileSync(path.join(root, '.frontend-skills/baseline.json'), '{')
  const broken = run(['audit', '--cwd', root, '--no-report'])
  assert.equal(broken.code, 2, 'a broken baseline is never read as empty')
  assert.match(broken.stderr, /not valid JSON/)
})

test('a second copy of a known line is a new finding', () => {
  const root = copyFixture('react-vite')
  run(['audit', '--cwd', root, '--update-baseline'])
  edit(path.join(root, 'src/App.tsx'), (t) => t.replace('<img src="/hero.jpg" />', '<img src="/hero.jpg" />\n      <img src="/hero.jpg" />'))
  assert.equal(json(run(['audit', '--cwd', root, '--json', '--no-report'])).rules['a11y/img-alt'].at.length, 1)
})

test('--sarif writes a SARIF 2.1.0 log with one result per finding', () => {
  const root = copyFixture('react-vite')
  const r = run(['audit', '--cwd', root, '--json', '--no-report', '--sarif', 'frontend.sarif'])
  const found = Object.values(json(r).rules).reduce((n, x) => n + x.at.length, 0)
  const log = JSON.parse(readFileSync(path.join(root, 'frontend.sarif'), 'utf8'))
  assert.equal(log.version, '2.1.0')
  const [{ tool, results }] = log.runs
  assert.equal(results.length, found)
  for (const x of results) {
    assert.equal(tool.driver.rules[x.ruleIndex].id, x.ruleId)
    assert.ok(['error', 'warning', 'note'].includes(x.level))
    assert.ok(x.locations[0].physicalLocation.region.startLine >= 1)
    assert.match(x.partialFingerprints['frontendSkills/v1'], /^[0-9a-f]{16}$/)
  }
  const alt = tool.driver.rules.find((x) => x.id === 'a11y/img-alt')
  assert.equal(alt.helpUri, 'https://skills.dawidolko.pl/rules/a11y/img-alt/')
  assert.equal(run(['audit', '--cwd', root, '--sarif']).code, 2)
})

test('a project check sees the whole project with --changed, so a definition in an untouched file counts', () => {
  const root = copyFixture('react-vite')
  const git = gitIn(root)
  writeFileSync(path.join(root, 'src/slots.css'), '.card-slot { container: card / inline-size; }\n')
  git('init', '-q')
  git('add', '.')
  git('commit', '-qm', 'base')
  writeFileSync(
    path.join(root, 'src/card.css'),
    '@container card (width > 30rem) { .card { display: grid; } }\n@container crad (width > 40rem) { .card { gap: 1rem; } }\n'
  )
  const got = json(run(['audit', '--cwd', root, '--json', '--changed', '--no-report']))
  assert.deepEqual(got.rules['css/container-query-container'].at, ['src/card.css:2'])
})

test('the CSS rules read styles inside scripts, a .ts file is read, and a file over 2 MB is named', () => {
  const dir = tempDir('scripts')
  writeFileSync(
    path.join(dir, 'a.tsx'),
    "import styled from 'styled-components'\nexport const A = styled.a`\n  &:focus { outline: none }\n`\nexport const B = styled.a`\n  /* fs-ignore a11y/focus-visible the parent shows it */\n  &:focus { outline: none }\n`\n"
  )
  writeFileSync(path.join(dir, 'b.ts'), 'export const run = (code: string) => eval(code)\n')
  writeFileSync(path.join(dir, 'big.css'), `a { color: red }\n${' '.repeat(2 * 1024 * 1024)}`)
  const r = run(['audit', '--no-report', '--json'], { cwd: dir })
  const json = JSON.parse(r.stdout)
  assert.deepEqual(json.rules['a11y/focus-visible'].at, ['a.tsx:3'])
  assert.deepEqual(json.rules['security/no-eval'].at, ['b.ts:1'])
  assert.deepEqual(json.unread, ['big.css'])
  assert.match(run(['audit', '--no-report'], { cwd: dir }).stdout, /Not read, over 2 MB \(1 file\): big\.css/)
})

test('a rule finds the same in a .ts file as in the .js or .tsx file it was written for', async () => {
  const dir = tempDir()
  const copies = {
    'webc/lit-unsafe-html': 'webc',
    'webc/host-hidden': 'webc',
    'next/public-env-secret': 'next'
  }
  const rules = loadRules().filter((r) => copies[r.id])
  const files = []
  for (const rule of rules) {
    const from = path.join(rule.dir, 'fixtures')
    const bad = readdirSync(from).find((f) => /^bad.*\.(?:js|jsx|tsx)$/.test(f))
    const name = `${rule.id.replace('/', '-')}.ts`
    writeFileSync(path.join(dir, name), readFileSync(path.join(from, bad), 'utf8'))
    files.push({ path: name, kind: 'ts', size: 1 })
  }
  const result = await runAudit({ root: dir, rules, stack: new Set(rules.flatMap((r) => r.stack)), files })
  for (const id of Object.keys(copies))
    assert.ok(
      result.findings.some((f) => f.id === id && f.file === `${id.replace('/', '-')}.ts`),
      id
    )
})

test('server code of SvelteKit is found in .ts files outside the routes too', async () => {
  const dir = tempDir()
  const name = 'cart.server.ts'
  writeFileSync(path.join(dir, name), 'const cart: string[] = []\nexport const add = (id: string) => {\n  cart.push(id)\n}\n')
  const rules = loadRules().filter((r) => r.id === 'svelte/kit-shared-server-state')
  const files = [{ path: name, kind: 'ts', size: 1 }]
  const { findings } = await runAudit({ root: dir, rules, stack: new Set(rules[0].stack), files })
  assert.deepEqual(
    findings.map((f) => f.file),
    [name]
  )
})
