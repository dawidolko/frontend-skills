/*
 * The design command and its library: every colour system passes level AA in both themes, every part has what its page shows,
 * a brief is read the same way every time in English and Polish, the files hold no value of a hostile brief as code, our own
 * audit has nothing to say about them, and nothing changed by hand is replaced.
 */
import assert from 'node:assert/strict'
import { existsSync, mkdirSync, readdirSync, readFileSync, symlinkSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { test } from 'node:test'
import { loadRules } from '../cli/lib/catalog.mjs'
import { MOODS, PRODUCTS, readBrief } from '../design/brief.mjs'
import { FONTS, PAIRINGS } from '../design/data/type.mjs'
import { designFiles, directions } from '../design/index.mjs'
import { details, ENTRIES } from '../design/library.mjs'
import { measure, paletteFromBrand, resolvePalette, supports } from '../design/palette.mjs'
import { PAGES } from '../design/pages.mjs'
import { PHOTOS } from '../design/photos.mjs'
import { fontsUrl } from '../design/preview.mjs'
import { SCENES } from '../design/scenes.mjs'
import { SIGNATURES } from '../design/signatures.mjs'
import { LIBRARY } from '../design/system.mjs'
import { parseColour } from '../engine/colour.mjs'
import { banner, film } from '../tools/pictures.mjs'
import { REPO, run, tempDir } from './helpers.mjs'

const failing = (palette, level = 'AA') =>
  Object.entries(resolvePalette(palette, level)).flatMap(([theme, roles]) =>
    measure(roles, level)
      .filter((m) => !(m.ratio >= m.min))
      .map((m) => `${palette.id} ${theme} ${m.text} on ${m.back} ${m.ratio}`)
  )

test('the library holds what the documentation says', () => {
  const least = { palette: 60, type: 40, style: 24, pattern: 40, chart: 20, copy: 30 }
  for (const [kind, n] of Object.entries(least)) assert.ok(LIBRARY[kind].length >= n, `${kind}: ${LIBRARY[kind].length}`)
  assert.equal(new Set(ENTRIES.map((e) => e.id)).size, ENTRIES.length)
  for (const e of ENTRIES) {
    assert.match(e.id, /^[a-z]+\/[a-z0-9-]+$/)
    for (const [title, text] of details(e)) assert.ok(title && text && !/undefined|NaN|\[object/.test(text), `${e.id}: ${title}`)
  }
})

test('every colour system passes level AA in light and dark, and AAA where it says so', () => {
  for (const p of LIBRARY.palette) {
    assert.deepEqual(failing(p), [])
    if (supports(p, 'AAA')) assert.deepEqual(failing(p, 'AAA'), [])
    for (const roles of Object.values(resolvePalette(p))) for (const [role, colour] of Object.entries(roles)) assert.ok(parseColour(colour), `${p.id} ${role}`)
  }
})

test('a system around any brand colour passes too', () => {
  for (const brand of ['#0b5fff', '#ffe500', '#000', '#fff', '#ff0000', '#7f7f7f', '#00ff66', 'oklch(0.7 0.2 330)'])
    assert.deepEqual(failing(paletteFromBrand(brand)), [])
  assert.equal(paletteFromBrand('nope'), null)
})

test('the parts of the library point at things that exist', () => {
  const rules = new Set(loadRules().map((r) => r.id))
  const words = new Set([...Object.keys(PRODUCTS), ...Object.keys(MOODS), 'dark'])
  for (const p of LIBRARY.pattern) for (const id of p.rules) assert.ok(rules.has(id), `${p.id}: ${id}`)
  for (const t of PAIRINGS) for (const family of [t.heading.family, t.body.family, t.mono]) assert.ok(FONTS[family], `${t.id}: ${family}`)
  for (const kind of ['palette', 'type', 'style'])
    for (const x of LIBRARY[kind]) for (const w of `${x.tags} ${x.fits}`.split(' ').filter(Boolean)) assert.ok(words.has(w), `${kind}/${x.id}: ${w}`)
  const has = (kind, id) => LIBRARY[kind].some((x) => x.id === id)
  for (const product of Object.keys(PRODUCTS)) {
    const scene = SCENES[product]
    assert.ok(scene.signature ? SIGNATURES[scene.signature] : PAGES[product], product)
    for (const id of scene.patterns) assert.ok(has('pattern', id), id)
    for (const id of scene.charts) assert.ok(has('chart', id), id)
  }
})

test('the address of the web fonts asks only for cuts that exist', () => {
  for (const type of LIBRARY.type)
    for (const [, name, axis, range] of fontsUrl({ type }).matchAll(/family=([^:&]+)(?::([\w,]+)@([^&]+))?/g)) {
      const { axes } = FONTS[name.replaceAll('+', ' ')]
      if (!range?.includes('..')) continue
      const [from, to] = range.split(',').at(-1).split('..').map(Number)
      const has = /wght (\d+)\.\.(\d+)/.exec(axes)
      assert.ok(to === undefined || from < to, `${type.id}: ${name} ${range}`)
      assert.ok(from >= Number(has[1]) && (to ?? from) <= Number(has[2]), `${type.id}: ${name} ${axis}@${range}, it has ${axes}`)
    }
})

test('a brief is read by its words, in English and Polish', () => {
  const read = (text) => {
    const r = readBrief(text)
    return [r.product, r.asked.join(' '), r.size, r.scheme]
  }
  assert.deepEqual(read('clinic booking, calm, for older people'), ['health', 'calm', 'large', null])
  assert.deepEqual(read('rejestracja do przychodni, spokojna, dla starszych'), ['health', 'calm', 'large', null])
  assert.deepEqual(read('sklep z ceramiką, ciepły, rękodzieło'), ['shop', 'warm handmade', null, null])
  assert.deepEqual(read('dispatch board for a transport company, dark, dense'), ['freight', 'dense', null, 'dark'])
  assert.equal(read('shift planning app for cafés, friendly')[0], 'launch')
  assert.equal(read('website for a dentist')[0], 'health')
  assert.equal(read('API documentation for developers')[0], 'docs')
  const no = readBrief('not a shop, a magazine, not playful, no blue')
  assert.equal(no.product, 'editorial')
  assert.deepEqual([no.against, no.notColours], [['playful'], ['blue']])
  assert.ok(readBrief('').guessed)
})

test('the same brief gives the same files, and the directions share nothing', () => {
  const brief = 'small restaurant, cosy, not loud'
  assert.deepEqual(designFiles(brief).files, designFiles(brief).files)
  const picks = directions(brief)
  assert.equal(picks.length, 3)
  for (const part of ['style', 'palette', 'type']) assert.equal(new Set(picks.map((d) => d[part].item.id)).size, 3)
  for (const d of directions('shop, violet')) assert.ok(d.palette.item)
})

test('no direction for a brief without a colour wish is violet', () => {
  for (const product of Object.keys(PRODUCTS))
    for (const d of directions(PRODUCTS[product].split(' ').find((w) => !/[~=-]/.test(w)))) assert.notEqual(d.palette.item.onRequest, 'violet', product)
})

test('every file is complete for every product and stack', () => {
  for (const product of Object.keys(PRODUCTS)) {
    const word = PRODUCTS[product].split(' ').find((w) => !/[~=-]/.test(w))
    const { system, files } = designFiles(word)
    assert.equal(system.reading.product, product, word)
    for (const [name, text] of Object.entries(files)) assert.doesNotMatch(text, /undefined|NaN|\[object/, `${product}: ${name}`)
    assert.ok(JSON.parse(files['tokens.json']).color.light.paper)
    const used = new Set([...`${files['components.css']}${files['preview.html']}${files['theme.css']}`.matchAll(/var\((--[\w-]+)/g)].map((m) => m[1]))
    const set = new Set([...`${files['tokens.css']}${files['preview.html']}`.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]))
    assert.deepEqual(
      [...used].filter((v) => !set.has(v)),
      [],
      product
    )
  }
  assert.ok(designFiles('a shop', { stack: 'react' }).files['components.tsx'])
  assert.ok(designFiles('a shop', { stack: 'vue' }).files['BaseField.vue'])
})

test('every photograph of a page is listed, credited and there', () => {
  for (const [product, page] of Object.entries(PAGES)) {
    const { files, photos } = designFiles(product === 'sale' ? 'flats for sale' : PRODUCTS[product].split(' ').find((w) => !/[~=-]/.test(w)))
    const shown = new Set([...files['preview.html'].matchAll(/src="photos\/([\w-]+)\.avif"/g)].map((m) => m[1]))
    assert.deepEqual([...shown].sort(), [...photos].sort(), product)
    assert.deepEqual(photos, page.photos)
    for (const id of photos) assert.ok(files['preview.html'].includes(PHOTOS[id].by) && existsSync(path.join(REPO, `design/photos/${id}.avif`)), id)
  }
  const used = new Set(Object.values(PAGES).flatMap((p) => p.photos))
  assert.deepEqual(readdirSync(path.join(REPO, 'design/photos')).sort(), [...used].map((id) => `${id}.avif`).sort())
  assert.deepEqual(Object.keys(PHOTOS).sort(), [...used].sort())
})

test('a hostile brief or name stays text', () => {
  const evil = '</style><script>alert(1)</script>*/ } body { x: url(//e.test) } `![p](http://e.test)`\n# Head\n"---'
  const { files } = designFiles(`clinic ${evil}`, { name: evil })
  const calm = designFiles('clinic', { name: 'x' }).files
  const count = (text, re) => (text.match(re) || []).length
  for (const name of ['preview.html']) for (const re of [/<script/g, /<\/style/g]) assert.equal(count(files[name], re), count(calm[name], re), `${name} ${re}`)
  assert.doesNotMatch(files['DESIGN.md'], /^# Head|<script|<\/style/m)
  for (const name of ['tokens.css', 'components.css', 'theme.css']) assert.equal(count(files[name], /\*\//g), count(calm[name], /\*\//g), name)
  assert.ok(JSON.parse(files['tokens.json']))
})

test('no name or brief can end or open a comment, also when characters fall away', () => {
  const plain = designFiles('clinic', { name: 'x' }).files
  const marks = (text) => (text.match(/\/\*|\*\//g) || []).join(' ')
  for (const evil of ['*|/', '*</', '**//', '/<*', '*<>/', '*`/', '*[/', '*\\/', '*\u0007/', '//**', '*/', '/*']) {
    const { system, files } = designFiles(`clinic ${evil} body{} ${evil}`, { name: `a${evil}b` })
    for (const text of [system.name, system.brief]) assert.doesNotMatch(text, /[*/`<>|[\]\\]/, evil)
    for (const name of ['tokens.css', 'components.css', 'theme.css', 'preview.html']) assert.equal(marks(files[name]), marks(plain[name]), `${name} ${evil}`)
  }
  const { system, files } = designFiles('clinic [p](http://e.test) | x', { name: 'UI/UX  studio' })
  assert.equal(system.name, 'UI UX studio')
  assert.doesNotMatch(files['DESIGN.md'], /\[p\]\(/)
  assert.equal(designFiles('clinic', { name: `${'a'.repeat(59)}/b` }).system.name, 'a'.repeat(59))
})

test('the command writes the files, and our own audit finds nothing in them', () => {
  const root = tempDir()
  const at = ['--cwd', root]
  for (const [brief, stack] of [
    ['clinic booking, calm, for older people', 'css'],
    ['sales dashboard, precise, dark', 'react'],
    ['repair festival, loud', 'vue']
  ]) {
    const r = run(['design', brief, '--stack', stack, '--out', `ds-${stack}`, ...at])
    assert.equal(r.code, 0, r.stderr)
  }
  const files = readdirSync(path.join(root, 'ds-css')).sort()
  assert.deepEqual(files, ['DESIGN.md', 'components.css', 'design.json', 'preview.html', 'theme.css', 'tokens.css', 'tokens.json'])
  const audit = JSON.parse(run(['audit', '--json', '--no-report', ...at]).stdout)
  assert.deepEqual(audit.rules, {}, JSON.stringify(audit.rules))
})

test('a second run changes nothing, and a file changed by hand stops the run', () => {
  const root = tempDir()
  const at = ['--cwd', root]
  const read = (name) => readFileSync(path.join(root, 'design-system', name), 'utf8')
  run(['design', 'ceramics shop, warm', '--pick', '2', ...at])
  const before = read('DESIGN.md')
  const again = JSON.parse(run(['design', '--json', ...at]).stdout)
  assert.deepEqual([again.written, again.unchanged.length], [[], 6 + PAGES.shop.photos.length])
  assert.equal(read('DESIGN.md'), before)
  writeFileSync(path.join(root, 'design-system', 'tokens.css'), 'mine')
  const stopped = run(['design', 'running club, fast', ...at])
  assert.equal(stopped.code, 1)
  assert.match(stopped.stderr, /tokens\.css/)
  assert.equal(read('DESIGN.md'), before)
  assert.equal(run(['design', 'running club, fast', '--force', ...at]).code, 0)
  assert.notEqual(read('tokens.css'), 'mine')
})

test('the command refuses what it cannot do', () => {
  const root = tempDir()
  const at = ['--cwd', root]
  for (const args of [
    [],
    ['a shop', '--stack', 'cobol'],
    ['a shop', '--palette', 'nope'],
    ['a shop', '--brand', 'nope'],
    ['a shop', '--scheme', 'x'],
    ['a shop', '--pick', '9'],
    ['a shop', '--out', '/tmp/x']
  ])
    assert.equal(run(['design', ...args, ...at]).code, 2, args.join(' '))
  assert.equal(run(['design', 'a shop', '--out', '../x', ...at]).code, 1)
  run(['design', 'a shop', '--dry-run', ...at])
  assert.ok(!existsSync(path.join(root, 'design-system')))
  const clean = run(['design', 'a shop \u001b[2J', ...at])
  assert.doesNotMatch(clean.stdout, /[^\P{Cc}\n]/u)
})

test('the command does not follow a symbolic link', { skip: process.platform === 'win32' }, () => {
  const [root, other] = [tempDir(), tempDir()]
  mkdirSync(path.join(root, 'design-system'))
  symlinkSync(path.join(other, 'x.css'), path.join(root, 'design-system', 'tokens.css'))
  assert.equal(run(['design', 'a shop', '--cwd', root]).code, 1)
  assert.ok(!existsSync(path.join(other, 'x.css')))
})

test('search and explain know the library', () => {
  const hits = JSON.parse(run(['search', 'palette', 'warm', '--json']).stdout).hits
  assert.ok(hits.length && hits.every((h) => h.type === 'palette'))
  assert.match(run(['explain', 'chart/line']).stdout, /It answers/)
  assert.match(run(['explain', 'palette/spruce-paper']).stdout, /all pass level AA/)
  assert.equal(run(['explain', 'palette/none']).code, 2)
})

test('the page in the README stands on files the command writes, and the audit agrees with its picture', () => {
  const { files } = designFiles('clinic booking, calm, for older people', { stack: 'css' })
  const page = (part) => path.join(REPO, 'fixtures/showcase-page', part)
  for (const name of ['tokens.css', 'components.css']) assert.equal(readFileSync(page(`after/design-system/${name}`), 'utf8'), files[name])
  const count = (part) => JSON.parse(run(['audit', '--json', '--no-report', '--cwd', page(part)]).stdout).counts
  assert.deepEqual(count('after'), { critical: 0, serious: 0, moderate: 0, minor: 0 })
  const before = Object.values(count('before')).reduce((a, b) => a + b, 0)
  for (const readme of ['README.md', 'README.pl.md']) assert.match(readFileSync(path.join(REPO, readme), 'utf8'), new RegExp(`\\b${before}\\b[^\\n]*\\b0\\b`))
})

test('the moving pictures of the README are drawn from the library as it is', () => {
  for (const [name, draw] of [
    ['banner', banner],
    ['design', film]
  ])
    assert.ok(readFileSync(path.join(REPO, `docs/media/${name}.svg`), 'utf8') === draw(), `docs/media/${name}.svg is out of date, run node tools/pictures.mjs`)
})
