/*
 * The commands that came with 1.0.0: `review` (what the inventory counts, what it leaves alone and which habits it
 * names), `contrast`, `search`, `explain` with the name of a skill, and the choice of skills that `init` records and
 * `learn`, `update` and `list` keep.
 */
import assert from 'node:assert/strict'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { test } from 'node:test'
import { loadRules, loadSkills } from '../cli/lib/catalog.mjs'
import { choiceProblem, matchSkills } from '../cli/lib/profile.mjs'
import { kindOf } from '../engine/files.mjs'
import { nearColours, takeInventory, toPx } from '../engine/inventory.mjs'
import { copyFixture, run, snapshot, tempDir } from './helpers.mjs'

const stock = (name, kind, text) => takeInventory({ files: [{ path: name, kind, size: text.length }], read: () => text })
const values = (group) => Object.fromEntries(group.values.map((v) => [v.value, v.uses]))

test('review counts literal values in pixels and variables apart', () => {
  const { groups } = stock(
    'a.css',
    'css',
    `:root { --ink: #123456; --gap: 1rem }
@font-face { font-family: Brand; src: url(#ffffff) }
h1 { font-size: 2rem; margin: 0 auto 16px; color: var(--ink) }
p { font: 400 1rem/1.5 Brand, serif; padding: 1rem 13px; gap: var(--gap); transition: color .2s ease-in, opacity 150ms }
.box { border-radius: 8px 8px 0 0; box-shadow: 0 1px 2px #0002; z-index: 10; background: #FFF url(a#abc.svg) }
@media (width >= 48rem) and (max-width: 900px) { p { font-size: clamp(1rem, 2vw, 2rem) } }`
  )
  assert.deepEqual(values(groups.fontSizes), { '16px': 1, '32px': 1, 'clamp(1rem, 2vw, 2rem)': 1 })
  assert.deepEqual(values(groups.distances), { '16px': 2, '13px': 1 })
  assert.equal(groups.distances.tokens, 1)
  assert.equal(groups.colours.tokens, 1)
  assert.deepEqual(values(groups.colours), { '#123456': 1, '#ffffff': 1, '#000000': 1 })
  assert.deepEqual(values(groups.durations), { '200ms': 1, '150ms': 1 })
  assert.deepEqual(values(groups.radii), { '8px': 2 })
  assert.deepEqual(values(groups.layers), { 10: 1 })
  assert.deepEqual(values(groups.breakpoints), { '768px': 1, '900px': 1 })
  assert.deepEqual(values(groups.fonts), { Brand: 1 })
  assert.equal(groups.distances.values.find((v) => v.value === '13px').at, 'a.css:4')
})

test('review reads <style> blocks, style attributes and literal Tailwind classes', () => {
  const vue = stock('a.vue', 'vue', '<template><p style="font-size: 13px">x</p></template>\n<style>\np { padding: 7px }\n</style>\n')
  assert.deepEqual(values(vue.groups.fontSizes), { '13px': 1 })
  assert.equal(vue.groups.distances.values[0].at, 'a.vue:3')
  const jsx = stock('a.jsx', 'jsx', '<p className="md:text-[13px] p-4 mt-[7px] bg-[#abc] z-[60] duration-[90ms]" />')
  assert.deepEqual([jsx.groups.fontSizes, jsx.groups.distances, jsx.groups.colours, jsx.groups.layers, jsx.groups.durations].map(values), [
    { '13px': 1 },
    { '7px': 1 },
    { '#aabbcc': 1 },
    { 60: 1 },
    { '90ms': 1 }
  ])
})

const project = (files) =>
  takeInventory({
    files: Object.entries(files).map(([name, text]) => ({ path: name, kind: kindOf(name), size: text.length })),
    read: (name) => files[name]
  }).groups

test('review resolves the named classes of Tailwind through the theme of the project', () => {
  const v4 = project({
    'app.css': '@import "tailwindcss";\n:root { --p: #0b5fff }\n@theme { --color-brand: var(--p); --text-tiny: 0.6875rem; --radius-card: 1.25rem }',
    'a.tsx': '<p className="md:p-4 text-tiny bg-brand/20 rounded-card text-sm text-blue-500 text-center text-[13px]" />'
  })
  assert.deepEqual(values(v4.fontSizes), { '11px': 1, '13px': 1, '14px': 1 })
  assert.deepEqual([v4.fontSizes.uses, v4.fontSizes.tokens], [1, 2])
  assert.deepEqual(values(v4.distances), { '16px': 1 })
  assert.deepEqual(values(v4.radii), { '20px': 1 })
  assert.deepEqual(values(v4.colours), { '#0b5fff': 2, 'blue-500': 1 })
  const v3 = project({
    'tailwind.config.ts':
      "export default { theme: { spacing: { 4: '1.1rem' }, extend: { colors: { brand: { DEFAULT: '#0b5fff' } }, fontSize: { tiny: ['0.7rem', {}] } } } } satisfies Config",
    'a.jsx': '<p className="p-4 text-tiny bg-brand rounded-sm" />'
  })
  assert.deepEqual([v3.distances, v3.fontSizes, v3.colours, v3.radii].map(values), [{ '17.6px': 1 }, { '11.2px': 1 }, { '#0b5fff': 1 }, { '2px': 1 }])
  assert.deepEqual(values(project({ 'a.jsx': '<p className="p-4 text-sm" />' }).distances), {})
})

test('review counts the styles inside scripts', () => {
  const g = project({ 'a.ts': "import { style } from '@vanilla-extract/css'\nexport const a = style({ fontSize: 13, color: '#123456' })" })
  assert.deepEqual([g.fontSizes, g.colours].map(values), [{ '13px': 1 }, { '#123456': 1 }])
})

test('review names habits of a stock look and stays quiet about a plain page', () => {
  const ids = (r) => r.signals.map((s) => s.id)
  const css = `h1 { background: linear-gradient(90deg, #6366f1, #a855f7); -webkit-background-clip: text; font-family: Inter, sans-serif }
${'.card { border-radius: 16px }\n'.repeat(8)}`
  assert.deepEqual(ids(stock('a.css', 'css', css)), ['cool-gradient', 'gradient-text', 'one-stock-font', 'one-large-radius'])
  assert.deepEqual(ids(stock('a.jsx', 'jsx', '<h1 className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text">x</h1>')), [
    'cool-gradient',
    'gradient-text'
  ])
  assert.deepEqual(ids(stock('b.css', 'css', ':root { --radius: 0.625rem; --primary: oklch(0.205 0 0) }')), ['stock-theme'])
  assert.deepEqual(ids(stock('c.css', 'css', 'h1 { background: linear-gradient(#fff, #eee); font-family: Literata, serif; border-radius: 4px }')), [])
})

test('nearly equal colours are paired, different ones are not', () => {
  const list = (...c) => c.map((value) => ({ value }))
  assert.deepEqual(
    nearColours(list('#f5f5f5', '#f4f4f5', '#111111')).map(([a, b]) => [a, b]),
    [['#f5f5f5', '#f4f4f5']]
  )
  assert.equal(toPx('0.75rem'), 12)
  assert.equal(toPx('50%'), null)
})

test('the review command reports, writes nothing and gives JSON to agents', () => {
  const root = tempDir()
  writeFileSync(
    path.join(root, 'index.html'),
    '<!doctype html><html lang="en"><title>x</title><style>p { font-size: 13px; padding: 7px }</style><p>Hi</p></html>'
  )
  const before = snapshot(root)
  const r = run(['review', '--cwd', root])
  assert.equal(r.code, 0, r.stderr)
  assert.match(r.stdout, /Font sizes, each used once: 13px at index\.html:1/)
  assert.match(r.stdout, /Distances off a 2px step: 7px/)
  assert.match(r.stdout, /design\/one-primary/)
  const json = JSON.parse(run(['review', '--cwd', root, '--json']).stdout)
  assert.equal(json.groups.fontSizes.values[0].value, '13px')
  assert.ok(json.questions.length > 10)
  assert.deepEqual(snapshot(root), before)
  assert.equal(run(['review', 'nowhere', '--cwd', root]).code, 2)
  assert.match(run(['review', '--cwd', copyFixture('react-vite')]).stdout, /files\.\n\nNo sizes, distances or colours are written/)
})

test('contrast tells the ratio, the nearest passing colour and an exit code', () => {
  const bad = run(['contrast', '#777', 'white'])
  assert.equal(bad.code, 1)
  assert.match(bad.stdout, /4\.47:1/)
  assert.match(bad.stdout, /Nearest text colour that reaches 4\.5:1: #767676/)
  assert.doesNotMatch(bad.stdout, /Nearest background/)
  assert.equal(run(['contrast', '#777', 'white', '--min', '3']).code, 0)
  const json = JSON.parse(run(['contrast', '#000', '#fff', '--json']).stdout)
  assert.deepEqual([json.ratio, json.passes, json.enoughFor.length], [21, true, 3])
  for (const args of [['#777'], ['nope', '#fff'], ['#777', '#ffffff80'], ['#777', '#fff', '--min', '40']]) assert.equal(run(['contrast', ...args]).code, 2)
})

test('search finds rules and skills by the beginning of words', () => {
  const r = run(['search', 'alt', 'image'])
  assert.equal(r.code, 0)
  assert.match(r.stdout, /rule {3}a11y\/img-alt/)
  assert.match(run(['search', 'colour', '--skills']).stdout, /^skill {2}fe-color-system/)
  assert.doesNotMatch(run(['search', 'dialog', '--skills']).stdout, /^rule /m)
  assert.equal(run(['search', 'qqqq']).code, 1)
  assert.equal(run(['search']).code, 2)
  const json = JSON.parse(run(['search', 'dialog', '--json', '--limit', '2']).stdout)
  assert.equal(json.hits.length, 2)
  assert.ok(json.total > 2)
})

test('explain also takes the name of a skill', () => {
  const r = run(['explain', 'fe-forms'])
  assert.equal(r.code, 0)
  assert.match(r.stdout, /^fe-forms {2}\(/)
  assert.match(r.stdout, /html\/nested-form/)
  assert.equal(JSON.parse(run(['explain', 'forms', '--json']).stdout).name, 'fe-forms')
  assert.match(run(['explain', 'nothing-like-this']).stderr, /search/)
})

test('a choice takes areas and skill names', () => {
  const skills = [
    { name: 'fe-a', area: 'design', requires: ['web'] },
    { name: 'fe-b', area: 'design', requires: ['web'] },
    { name: 'fe-c', area: 'styling', requires: ['web'] },
    { name: 'fe-d', area: 'styling', requires: ['vue'] }
  ]
  const names = (choice) => matchSkills(skills, ['web'], choice).map((s) => s.name)
  assert.deepEqual(names(null), ['fe-a', 'fe-b', 'fe-c'])
  assert.deepEqual(names({ only: ['design'], without: ['fe-b'] }), ['fe-a'])
  assert.deepEqual(names({ without: ['design'] }), ['fe-c'])
  assert.deepEqual(names({ only: ['fe-d'] }), [], 'a choice never installs a skill that does not fit the stack')
  assert.match(choiceProblem(skills, { only: ['desing'] }), /desing/)
  assert.equal(choiceProblem(skills, { only: ['design'], without: ['fe-a'] }), null)
})

test('init records the choice; learn, update and list keep it; a new choice replaces it', () => {
  const root = copyFixture('react-vite')
  const r = run(['init', '--cwd', root, '--yes', '--no-audit', '--without', 'design,fe-i18n'])
  assert.equal(r.code, 0, r.stderr)
  const profile = () => JSON.parse(readFileSync(path.join(root, '.frontend-skills/profile.json'), 'utf8'))
  const skill = (name) => existsSync(path.join(root, `.claude/skills/${name}/SKILL.md`))
  assert.deepEqual(profile().choice, { only: [], without: ['design', 'fe-i18n'] })
  assert.ok(skill('fe-react') && !skill('fe-charts') && !skill('fe-i18n'))
  assert.equal(run(['learn', '--cwd', root, '--yes']).code, 0)
  assert.equal(run(['update', '--cwd', root]).code, 0)
  assert.ok(!skill('fe-charts') && !profile().skills.includes('fe-charts'))
  assert.match(run(['list', '--cwd', root]).stdout, /Chosen at init: without design, fe-i18n/)
  assert.equal(run(['init', '--cwd', root, '--yes', '--no-audit', '--only', 'accessibility']).code, 0)
  assert.ok(skill('fe-a11y-core') && !skill('fe-react'))
  assert.equal(run(['init', '--cwd', root, '--yes', '--no-audit', '--only', '']).code, 0)
  assert.ok(skill('fe-charts') && profile().choice === undefined)
  assert.equal(run(['init', '--cwd', root, '--yes', '--only', 'nope']).code, 2)
})

test('new writes files that pass the validator once their place is known, and never overwrites', () => {
  const clone = tempDir()
  writeFileSync(path.join(clone, 'package.json'), '{ "name": "frontend-skills", "version": "9.9.9" }')
  const made = run(['new', 'rule', 'html/some-thing', '--static', '--cwd', clone])
  assert.equal(made.code, 0, made.stderr)
  const files = Object.keys(snapshot(clone)).filter((f) => f.startsWith('rules/'))
  assert.deepEqual(
    files.sort(),
    ['check.mjs', 'fixtures/bad.html', 'fixtures/good.html', 'rule.md'].map((f) => `rules/html/some-thing/${f}`)
  )
  const [rule] = loadRules(clone)
  assert.deepEqual([rule.id, rule.check, rule.hasCheck, rule.sources.length], ['html/some-thing', 'static', true, 1])
  assert.ok(rule.why && rule.fix && rule.examples)
  assert.equal(run(['new', 'skill', 'design/fe-some-thing', '--cwd', clone]).code, 0)
  assert.equal(loadSkills(clone)[0].name, 'fe-some-thing')
  assert.match(readFileSync(path.join(clone, 'skills/design/fe-some-thing/references/example.md'), 'utf8'), /## Bad[\s\S]*## Good[\s\S]*## Checklist/)
  assert.match(run(['new', 'rule', 'html/some-thing', '--cwd', clone]).stderr, /exists already/)
  for (const bad of [
    ['rule', 'nope/x'],
    ['rule', '../x'],
    ['skill', 'design/some'],
    ['thing', 'a/b']
  ])
    assert.equal(run(['new', ...bad, '--cwd', clone]).code, 2)
  assert.equal(run(['new', 'rule', 'html/x', '--cwd', tempDir()]).code, 2)
})
