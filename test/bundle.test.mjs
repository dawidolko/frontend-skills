/*
 * Proves that the engine of the page skills.dawidolko.pl/check is the engine of the command: the bundle runs in a
 * bare context with no Node.js in it, and gives the same findings on the same lines as the command's runner for
 * every single-file fixture of every rule. Also checks what the page counts as "needs the whole project".
 */
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { test } from 'node:test'
import vm from 'node:vm'
import { loadRules } from '../cli/lib/catalog.mjs'
import { kindOf } from '../engine/files.mjs'
import { runAudit } from '../engine/index.mjs'
import { STACKS } from '../engine/snippet.mjs'
import { designFiles } from '../design/index.mjs'
import { bundleDesign, bundleEngine } from '../tools/bundle-engine.mjs'

const context = vm.createContext({})
vm.runInContext(`globalThis.self = globalThis;\n${bundleEngine()}`, context)
const web = context.frontendSkills
const rules = loadRules()

test('the browser engine reports what the command reports, on every fixture', async () => {
  let compared = 0
  for (const rule of rules.filter((r) => r.hasCheck && !r.applies.includes('project') && !r.requires.length)) {
    const dir = path.join(rule.dir, 'fixtures')
    for (const file of readdirSync(dir).filter((f) => kindOf(f) && !['image', 'svg', 'font'].includes(kindOf(f)))) {
      const kind = kindOf(file)
      const text = readFileSync(path.join(dir, file), 'utf8')
      const got = Array.from(web.audit({ text, kind }).findings).filter((f) => f.id === rule.id)
      const ran = web.rules.find((r) => r.id === rule.id)
      assert.ok(ran, `${rule.id} is in the bundle`)
      if (rule.stack.length && !rule.stack.some((s) => STACKS[kind].includes(s))) continue
      const want = (await runAudit({ root: dir, rules: [rule], files: [{ path: file, kind, size: text.length }], stack: new Set(rule.stack) })).findings
      assert.deepEqual(
        got.map((f) => [f.line, f.message]),
        want.map((f) => [f.line, f.message]),
        `${rule.id} on ${file}`
      )
      compared++
    }
  }
  assert.ok(compared > 250, `only ${compared} fixtures compared`)
})

test('a pasted file never runs rules that need the project', () => {
  const r = web.audit({ text: '.site-header { position: sticky; top: 0; }\r\n@container (width > 30rem) { .a:focus { outline: 0; } }', kind: 'css' })
  assert.deepEqual(
    Array.from(r.findings, (f) => [f.id, f.line]),
    [['a11y/focus-visible', 2]]
  )
  assert.ok(r.needProject > 0)
  assert.equal(web.audit({ text: '', kind: 'html' }).findings.length, 0)
})

test('the design engine makes the same files in the browser as in the command', () => {
  const page = vm.createContext({})
  vm.runInContext(`globalThis.self = globalThis;\n${bundleDesign()}`, page)
  const { designFiles: inPage, directions: three, STACKS: stacks } = page.frontendDesign
  for (const [i, brief] of ['clinic booking, calm, for older people', 'sklep z ceramiką, ciepły', 'trading dashboard, dark, dense'].entries()) {
    const options = { stack: stacks[i] }
    assert.deepEqual({ ...inPage(brief, options).files }, designFiles(brief, options).files)
    assert.equal(three(brief, {}).length, 3)
  }
})
