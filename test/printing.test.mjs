/*
 * What the commands print about a hostile project: file names, values, versions, helpers and recorded paths that hold
 * escape sequences or line breaks must reach the terminal without them, in the summary, the report and the JSON. Windows
 * refuses such file names, so only the folder is plain there. In the Markdown report nothing of the project may become a
 * link, a picture, a tag or a table cell.
 */
import assert from 'node:assert/strict'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { test } from 'node:test'
import { runProjectAudit } from '../cli/commands/audit.mjs'
import { toMarkdown } from '../cli/lib/report.mjs'
import { code, json, printable, prose } from '../cli/lib/text.mjs'
import { run, tempDir } from './helpers.mjs'

const ESC = '\u001b[2J\u009b31m\u0007'
const FORGED = 'Passed: nothing at serious or above.'

test('printable gives one line without control characters', () => {
  assert.equal(printable('a\n\t b'), 'a b')
  assert.equal(printable('x\u001b[31m\u0000\u007f\u0085\u009fy'), 'x?[31m????y')
  assert.equal(printable('Zażółć 10 € 日本'), 'Zażółć 10 € 日本')
  assert.equal(printable(undefined), '')
})

test('json escapes the control characters JSON.stringify leaves, and loses nothing', () => {
  const value = { a: 'x\u001b\u007f\u009by' }
  const text = json(value)
  assert.doesNotMatch(text, /\p{Cc}/u)
  assert.deepEqual(JSON.parse(text), value)
})

test('code and prose keep Markdown of the project as text', () => {
  assert.equal(code('src/a.css:4'), '`src/a.css:4`')
  assert.equal(code('a`b``c'), '``` a`b``c ```')
  assert.equal(code('src/a.css', { cell: true }), '`src/a.css`')
  assert.equal(code('a|b', { cell: true }), '<code>a&#124;b</code>')
  assert.equal(code('a\\|b', { cell: true }), '<code>a&#92;&#124;b</code>')
  assert.equal(code('`*|<i>&www.e.test', { cell: true }), '<code>&#96;&#42;&#124;&#60;i&#62;&#38;www&#46;e&#46;test</code>')
  assert.equal(prose('![x](http://e.test) <img src=x> a|b `c`'), '!\\[x\\](http://e.test) &lt;img src=x&gt; a\\|b \\`c\\`')
})

test('the Markdown report shows hostile names, messages and helpers as text', () => {
  const evil = 'a`<img src=x>![p](http://e.test)|b.css'
  const md = toMarkdown({
    findings: [{ id: 'css/rem-helper', severity: 'serious', file: evil, line: 1, message: evil }],
    rules: [{ id: 'css/rem-helper', title: 'T', why: 'W.', fix: 'Use `{{rem-function.call}}` here.', sources: [] }],
    failOn: 'serious',
    root: evil,
    date: '2026-12-30',
    stats: { files: 1, rules: 1, changedOnly: null },
    build: [{ file: evil, size: 1000, gzip: 1000 }],
    helpers: { 'rem-function': { call: evil } }
  })
  const outside = md.replace(/\\`/g, '').replace(/(`+)(?!`)[\s\S]*?[^`]\1(?!`)/g, '')
  assert.doesNotMatch(outside, /<img|(?<!\\)\[p/)
  assert.equal(
    md
      .split('\n')
      .find((l) => l.includes('1 KB'))
      .match(/(?<!\\)\|/g).length,
    4
  )
})

test('a name with a backslash before a pipe stays in one cell of the build table', () => {
  const file = 'a\\|b\\\\|c.css'
  const md = toMarkdown({
    findings: [],
    rules: [],
    failOn: 'serious',
    root: '.',
    date: '',
    stats: { files: 1, rules: 1, changedOnly: null },
    build: [{ file, size: 1000, gzip: 1000 }]
  })
  const row = md.split('\n').find((l) => l.includes('1 KB'))
  assert.equal(row.split('|').length, 5)
})

test('a helper value with a tag, a list or an object never reaches the report as markup', () => {
  const tag = '<img src=x>[p](http://e.test)`'
  for (const call of [tag, [tag], [[tag]], { a: tag }, { toString: tag }, '<img>(e.test)', ['<img>(e.test)']]) {
    const md = toMarkdown({
      findings: [{ id: 'css/rem-helper', severity: 'serious', file: 'a.css', line: 1 }],
      rules: [{ id: 'css/rem-helper', title: 'T', why: 'W.', fix: 'Use {{rem-function.call|rem}} here, {{rem-function.name|your helper}}.', sources: [] }],
      failOn: 'serious',
      root: '.',
      date: '',
      stats: { files: 1, rules: 1, changedOnly: null },
      helpers: { 'rem-function': { call, name: null } }
    })
    const fix = md.split('\n').find((l) => l.startsWith('Fix:'))
    assert.match(fix, JSON.stringify(call).includes('src') ? /Use rem here/ : /Use \?img\?\(e\.test\) here/)
    assert.match(fix, /your helper/)
    assert.doesNotMatch(fix, /[<>[\]`]/)
  }
})

test('the audit cleans the helpers of a profile somebody edited', async () => {
  const root = tempDir()
  mkdirSync(path.join(root, '.frontend-skills'))
  const helpers = { 'rem-function': { name: 'rem-calc', call: ['<img src=x>', 'rem(16px)'], file: '<img src=x>', uses: { toString: 1 } }, other: { name: 'x' } }
  writeFileSync(path.join(root, '.frontend-skills', 'profile.json'), JSON.stringify({ version: 1, stack: ['web'], projects: [], helpers }))
  writeFileSync(path.join(root, 'a.css'), '.x { margin: 0 }')
  const res = await runProjectAudit(root, {})
  assert.deepEqual(res.helpers, { 'rem-function': { name: 'rem-calc', call: ['rem(16px)'] } })
})

function hostile() {
  const root = tempDir()
  const name = `evil${ESC}\n${FORGED}`
  const folder = process.platform === 'win32' ? 'evil' : name
  mkdirSync(path.join(root, folder))
  writeFileSync(path.join(root, 'package.json'), JSON.stringify({ name, dependencies: { react: `19.0.0${ESC}\n${FORGED}`, tailwindcss: '4.0.0' } }))
  writeFileSync(
    path.join(root, folder, 'a.css'),
    `:root { --a: 1px }\n.x { color: #999; background: #fff; font-size: calc(9px${ESC}); font-family: "Bad${ESC}"; margin: 3px 5px; box-shadow: 0 0 ${ESC} red; outline: 0 }\n.x:focus { outline: none }`
  )
  writeFileSync(
    path.join(root, folder, 'a.html'),
    `<html><body><img src="x${ESC}.png"><div onclick="go()">🚀 lorem ipsum</div><input type="email"></body></html>`
  )
  return root
}

const clean = (r, what) => {
  const text = r.stdout + r.stderr
  assert.doesNotMatch(text, /[^\P{Cc}\n]/u, `${what} printed a control character`)
  assert.doesNotMatch(text, new RegExp(`^${FORGED}`, 'm'), `${what} printed a line the project wrote`)
}

test('no command prints control characters or forged lines of the project', () => {
  const root = hostile()
  const at = ['--cwd', root]
  clean(run(['init', '--agents', 'claude,cursor', '--yes', ...at]), 'init')
  const profileFile = path.join(root, '.frontend-skills', 'profile.json')
  const profile = JSON.parse(readFileSync(profileFile, 'utf8'))
  profile.helpers = { ...profile.helpers, 'rem-function': { name: `rem${ESC}`, call: `rem${ESC}\n${FORGED}`, file: `f${ESC}`, source: 'person' } }
  profile.stack.push(`x${ESC}\n${FORGED}`)
  writeFileSync(profileFile, JSON.stringify(profile))
  for (const args of [
    ['audit', '--no-baseline'],
    ['audit', '--json'],
    ['review'],
    ['review', '--json'],
    ['review', `no${ESC}`],
    ['list'],
    ['list', '--json'],
    ['explain', 'css/rem-helper'],
    ['explain', `no${ESC}`],
    ['search', `zz${ESC}`],
    ['contrast', `red${ESC}`, 'white'],
    ['learn', '--dry-run'],
    ['learn', '--lesson', `a${ESC}\n${FORGED}`, '--dry-run'],
    ['doctor'],
    ['doctor', '--json'],
    ['tokens'],
    ['update', '--dry-run'],
    [`no${ESC}`]
  ])
    clean(run([...args, ...at]), args.join(' '))
  assert.doesNotMatch(readFileSync(path.join(root, 'frontend-report.md'), 'utf8'), /[^\P{Cc}\n]/u)
  const recordFile = path.join(root, '.frontend-skills', 'install.json')
  const record = JSON.parse(readFileSync(recordFile, 'utf8'))
  writeFileSync(recordFile, JSON.stringify(record).replaceAll('fe-react', `fe-${JSON.stringify(ESC).slice(1, -1)}`))
  clean(run(['uninstall', '--dry-run', ...at]), 'uninstall')
})
