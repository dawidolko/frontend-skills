/*
 * What the commands print about a hostile project: file names, values, versions, helpers and recorded paths that hold
 * escape sequences or line breaks must reach the terminal without them, in the summary, the report and the JSON.
 */
import assert from 'node:assert/strict'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { test } from 'node:test'
import { json, printable } from '../cli/lib/text.mjs'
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

function hostile() {
  const root = tempDir()
  const name = `evil${ESC}\n${FORGED}`
  mkdirSync(path.join(root, name))
  writeFileSync(path.join(root, 'package.json'), JSON.stringify({ name, dependencies: { react: `19.0.0${ESC}\n${FORGED}`, tailwindcss: '4.0.0' } }))
  writeFileSync(
    path.join(root, name, 'a.css'),
    `:root { --a: 1px }\n.x { color: #999; background: #fff; font-size: calc(9px${ESC}); font-family: "Bad${ESC}"; margin: 3px 5px; box-shadow: 0 0 ${ESC} red; outline: 0 }\n.x:focus { outline: none }`
  )
  writeFileSync(
    path.join(root, name, 'a.html'),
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
