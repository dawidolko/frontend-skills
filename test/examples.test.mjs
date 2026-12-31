/*
 * Proves the worked example of every skill (references/example.md) with the audit itself: the block under "## Bad"
 * gives exactly the rules that the text names as reported, the block under "## Good" gives none, and every rule the
 * text leaves to a person exists. The stack comes from the skill and from the packages that the code imports.
 */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { test } from 'node:test'
import { loadRules, loadSkills } from '../cli/lib/catalog.mjs'
import { PACKAGES } from '../cli/lib/detect.mjs'
import { activeChecks, runChecks } from '../engine/core.mjs'
import { kindOf } from '../engine/files.mjs'
import { loadChecks } from '../engine/index.mjs'

const NAMES = {
  html: 'page.html',
  jsx: 'Example.jsx',
  tsx: 'Example.tsx',
  js: 'example.js',
  ts: 'example.ts',
  css: 'example.css',
  scss: 'example.scss',
  vue: 'AppExample.vue',
  svelte: 'Example.svelte',
  astro: 'Example.astro',
  json: 'package.json'
}
const rules = loadRules()
const ids = new Set(rules.map((r) => r.id))
const checks = await loadChecks(rules)

function block(text, heading) {
  const part = text.split(`\n## ${heading}\n`)[1] ?? ''
  const m = /^\s*```(\w+)(?: (\S+))?\n([\s\S]*?)\n```\n([\s\S]*?)(?=\n## |$)/.exec(part)
  return m && { lang: m[1], file: m[2] ?? NAMES[m[1]], code: m[3], after: m[4] }
}

const packageKey = (name) => PACKAGES.find(([p]) => (p.endsWith('/*') ? name.startsWith(p.slice(0, -1)) : name === p || name.startsWith(`${p}/`)))?.[2]

function reported({ file, code }, stack) {
  const files = [{ path: file, kind: kindOf(file), size: code.length }]
  const found = runChecks({ files, read: (p) => (p === file ? code : ''), checks: activeChecks(checks, { stack }) })
  return [...new Set(found.map((f) => f.id))].sort()
}

for (const skill of loadSkills())
  test(`${skill.name}: the worked example is true`, () => {
    const text = readFileSync(path.join(skill.dir, 'references', 'example.md'), 'utf8')
    const bad = block(text, 'Bad')
    const good = block(text, 'Good')
    assert.ok(bad?.file && good?.file, 'both blocks have a language the test knows')
    const own = skill.requires.filter((k) => k !== 'web')
    const imports = [...`${bad.code}\n${good.code}`.matchAll(/from ['"]([^'".][^'"]*)['"]/g)].map((m) => packageKey(m[1]))
    const stack = new Set([...(own.length ? own : /^[jt]sx$/.test(bad.lang) ? ['react'] : []), ...imports.filter(Boolean)])
    const [says, byHand = ''] = bad.after.split('A person or the agent checks')
    const named = (s) => [...s.matchAll(/`([a-z][a-z0-9]*\/[a-z0-9-]+)`/g)].map((m) => m[1])
    assert.deepEqual(reported(bad, stack), named(says).sort(), 'the bad block gives the rules that the text names')
    assert.deepEqual(reported(good, stack), [], 'the good block is clean')
    for (const id of named(byHand)) assert.ok(ids.has(id), `${id} exists`)
  })
