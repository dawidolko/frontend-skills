/*
 * Unit tests of the front matter reader, the markup scanner (HTML, JSX in TS, Vue, Svelte, Astro, Angular) and the
 * CSS and script scanners: the cases that decide whether a rule sees an element or a declaration at the right line.
 */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { FrontMatterError, parseFrontMatter, stringifyFrontMatter } from '../cli/lib/frontmatter.mjs'
import { fullSelector, parseCss } from '../engine/parse/css.mjs'
import { lineIndex, parseMarkup } from '../engine/parse/markup.mjs'
import { parseScriptStyles } from '../engine/parse/script-styles.mjs'
import { blank } from '../rules/js/source.mjs'

const names = (r) => r.elements.map((e) => `${e.line}:${e.name}`)

test('front matter: scalars, lists, maps, list of maps, CRLF and BOM', () => {
  const text =
    '﻿---\r\nname: fe-x\r\ndescription: "A: quoted"\r\nmetadata:\r\n  title: X\r\napplies:\r\n  - html\r\n  - jsx\r\nsources:\r\n  - title: A\r\n    url: https://a.example\r\n---\r\n# Body\r\n'
  const { data, body, bodyLine } = parseFrontMatter(text)
  assert.deepEqual(data, {
    name: 'fe-x',
    description: 'A: quoted',
    metadata: { title: 'X' },
    applies: ['html', 'jsx'],
    sources: [{ title: 'A', url: 'https://a.example' }]
  })
  assert.equal(body, '# Body\n')
  assert.equal(bodyLine, 13)
})

test('front matter: refuses what other YAML readers would read differently', () => {
  for (const bad of ['---\nname: a: b\n---\n', '---\nname: [a]\n---\n', '---\nname: a\nname: b\n---\n', '---\n\tname: a\n---\n', '---\nname: a\n'])
    assert.throws(() => parseFrontMatter(bad), FrontMatterError, bad)
})

test('front matter: stringify round-trips', () => {
  const data = { name: 'fe-x', description: 'Has: colon', tags: ['a', '-b'], metadata: { k: 'v' } }
  assert.deepEqual(parseFrontMatter(stringifyFrontMatter(data)).data, data)
})

test('jsx: comparisons, generics and regex are not tags; nested JSX in expressions is', () => {
  const src = [
    'const re = /<div>/g',
    'function f<T>(a: Array<T>) { return a.length < 2 }',
    'export const A = () => (',
    '  <ul className="x" {...rest}>',
    '    {items.map((i, n) => <li key={n} onClick={go}>{i > 1 ? <b /> : null}</li>)}',
    '  </ul>',
    ')'
  ].join('\n')
  const r = parseMarkup(src, 'jsx')
  assert.deepEqual(names(r), ['4:ul', '5:li', '5:b'])
  const [ul, li] = r.elements
  assert.equal(ul.spread, true)
  assert.equal(ul.attrs.get('class').value, 'x')
  assert.equal(li.attrs.get('onclick').event, true)
  assert.equal(li.attrs.get('key').dynamic, true)
  assert.deepEqual(r.elements[2].ancestors, ['ul', 'li'])
})

test('jsx: components keep their name and are flagged', () => {
  const r = parseMarkup('const a = <Image src={x} /> ; const b = <Foo.Bar />', 'jsx')
  assert.deepEqual(
    r.elements.map((e) => [e.name, e.component]),
    [
      ['Image', true],
      ['Foo.Bar', true]
    ]
  )
})

test('vue: only the template block, bindings and events normalised, styles collected', () => {
  const src =
    '<script setup>\nconst a = 1 < 2\n</script>\n<template>\n  <img :src="u" @click="go" v-bind="attrs">\n  <p>{{ a<b }}</p>\n</template>\n<style lang="scss">\n.a { color: red }\n</style>\n'
  const r = parseMarkup(src, 'vue')
  assert.deepEqual(names(r), ['5:img', '6:p'])
  assert.equal(r.elements[0].attrs.get('src').dynamic, true)
  assert.equal(r.elements[0].attrs.get('onclick').event, true)
  assert.equal(r.elements[0].spread, true)
  assert.equal(r.styles[0].lang, 'scss')
})

test('svelte, astro and angular attribute forms', () => {
  const s = parseMarkup('<button on:click={go} {disabled} {...rest}>x</button>', 'svelte').elements[0]
  assert.equal(s.attrs.get('onclick').event, true)
  assert.equal(s.attrs.get('disabled').dynamic, true)
  assert.equal(s.spread, true)
  const a = parseMarkup('---\nconst x = 1 < 2\n---\n<ul>{list.map((i) => <li>{i}</li>)}</ul>', 'astro')
  assert.deepEqual(names(a), ['4:ul', '4:li'])
  const g = parseMarkup('<img [src]="u" [attr.alt]="t" (click)="go()">', 'angular').elements[0]
  assert.equal(g.attrs.get('alt').dynamic, true)
  assert.equal(g.attrs.get('onclick').event, true)
})

test('html: comments, raw text, implied end tags, doctype and line numbers', () => {
  const r = parseMarkup('<!doctype html>\n<!-- <img> -->\n<script>if (a < b) {}</script>\n<ul><li>a<li>b</ul>\n<textarea><p></textarea>', 'html')
  assert.equal(r.doctype, true)
  assert.deepEqual(names(r), ['3:script', '4:ul', '4:li', '4:li', '5:textarea'])
  assert.deepEqual(r.elements[3].ancestors, ['ul'])
})

test('css: nesting, comments, strings, SCSS comments and interpolation', () => {
  const css =
    '/* a { b: c } */\n.a {\n  content: "}";\n  &:focus { outline: none; }\n  #{$x}: 1;\n}\n// .b { c: d }\n@media (min-width: 1px) { .c { height: 100vh !important } }\n'
  const { blocks } = parseCss(css, { scss: true })
  assert.deepEqual(
    blocks.map((b) => [b.line, b.prelude]),
    [
      [2, '.a'],
      [4, '&:focus'],
      [8, '@media (min-width: 1px)'],
      [8, '.c']
    ]
  )
  assert.equal(fullSelector(blocks[1]), '.a:focus')
  const { start, end, ...decl } = blocks[3].decls[0]
  assert.deepEqual(decl, { prop: 'height', value: '100vh', important: true, line: 8 })
  assert.equal(css.slice(start, end).trim(), 'height: 100vh !important')
  assert.equal(css.slice(blocks[3].open - 4, blocks[3].open), '.c {')
})

test('markup: an attribute knows where its source begins and ends, in every dialect', () => {
  const at = (text, kind, name) => {
    const a = parseMarkup(text, kind).elements[0].attrs.get(name)
    return text.slice(a.start, a.end)
  }
  assert.equal(at('<img alt = "a b" src=x>', 'html', 'alt'), 'alt = "a b"')
  assert.equal(at('<img alt="a" src=x>', 'html', 'src'), 'src=x')
  assert.equal(at('<input disabled class="a">', 'html', 'disabled'), 'disabled')
  assert.equal(at('const a = <b className={x ? "a" : "b"} id="c" />', 'jsx', 'class'), 'className={x ? "a" : "b"}')
  assert.equal(at('const a = <b hidden id="c" />', 'jsx', 'hidden'), 'hidden')
  assert.equal(at('<a {href} title="{t} x">', 'svelte', 'href'), '{href}')
  assert.equal(at('<template>\n<a :href="u" id="x">y</a>\n</template>', 'vue', 'href'), ':href="u"')
})

test('markup: contentStart and end frame the content; JSX in an attribute belongs to the element that receives it', () => {
  const text = 'const a = <Tip content={<b>x</b>}><i>go</i></Tip>'
  const { elements } = parseMarkup(text, 'jsx')
  const [tip, bold, italic] = elements
  assert.equal(text.slice(tip.contentStart, tip.end), '<i>go</i></Tip>')
  assert.equal(bold.parent, tip)
  assert.equal(italic.parent, tip)
  const html = '<p class="a>b">Hi <b>you</b></p>'
  assert.equal(html.slice(parseMarkup(html, 'html').elements[0].contentStart), 'Hi <b>you</b></p>')
})

test('scripts: a slash in a closing tag is not the start of a regular expression', () => {
  assert.equal(blank('<li>{a}</li>; b = /x{y/'), '<li>{a}</li>; b = /   /')
  assert.equal(blank('<i a={b} />; c'), '<i a={b} />; c')
})

const styles = (text) => parseScriptStyles(text, lineIndex(text))
const flat = (r) => r.blocks.flatMap((b) => b.decls.map((d) => `${d.line} ${[...b.parents, b.prelude].join(' ')} { ${d.prop}: ${d.value} }`))

test('styles in scripts: tagged templates of styled-components, with interpolations as variables', () => {
  const src = `import styled, { css as c, keyframes } from 'styled-components'
const quote = /['"\`]/
const fade = keyframes\`from { opacity: 0 }\`
const B = styled.button.attrs({ type: 'button' })<{ $w: boolean }>\`
  color: \${(p) => p.theme.ink};
  \${({ $w }) => $w && c\`width: 100vw;\`}
  padding: 13px;
  &:hover { outline: none }
\`
const L = styled(Link)\`margin: 1px\`
const app = <p>don't {fade}</p>
`
  const r = styles(src)
  assert.deepEqual(
    flat(r).filter((l) => !l.includes('$')),
    [
      '3 @keyframes styles from { opacity: 0 }',
      '7 button { padding: 13px }',
      '6 .styles { width: 100vw }',
      '8 button &:hover { outline: none }',
      '10 .Link { margin: 1px }'
    ]
  )
  assert.match(flat(r)[1], /^5 button \{ color: \$x+ \}$/)
  assert.equal(r.text.length, src.length)
  assert.ok(!r.text.includes('const'))
})

test('styles in scripts: objects of Emotion, vanilla-extract and StyleX', () => {
  assert.deepEqual(
    flat(
      styles(
        "import styled from '@emotion/styled'\nconst A = styled('nav')({ zIndex: 3, marginTop: 4, WebkitLineClamp: 2 }, (p) => ({\n  color: p.c, '&:focus': { outline: 0 } }))"
      )
    ),
    ['2 nav { z-index: 3 }', '2 nav { margin-top: 4px }', '2 nav { -webkit-line-clamp: 2 }', '3 nav { color: $value }', '3 nav &:focus { outline: 0 }']
  )
  assert.deepEqual(flat(styles("import { css } from '@emotion/react'\nconst a = <p css={{ color: 'red' }} />")), ['2 .styles { color: red }'])
  assert.deepEqual(
    flat(
      styles(
        "import { style, globalStyle } from '@vanilla-extract/css'\nexport const a = style({ selectors: { '&:focus': { outline: 'none' } }, '@media': { '(width > 1px)': { gap: 2 } } })\nglobalStyle('html', { height: '100vh' })"
      )
    ),
    ['2 .styles &:focus { outline: none }', '2 .styles @media (width > 1px) { gap: 2px }', '3 html { height: 100vh }']
  )
  assert.deepEqual(
    flat(styles("import * as stylex from '@stylexjs/stylex'\nconst s = stylex.create({ root: { color: { default: 'red', ':hover': 'blue' } } })")),
    ['2 .root { color: red }', '2 .root &:hover { color: blue }']
  )
})

test('styles in scripts: a function of your own called css is not read', () => {
  assert.equal(styles("import { css } from './mine'\nconst a = css`outline: none`"), null)
  assert.equal(styles("import x from 'styled-components'\nimport { css } from './mine'\nconst a = css`outline: none`"), null)
})

test('styles in scripts: a file built to be slow is read in time', () => {
  const head = "import styled, { css } from 'styled-components'\n"
  const n = 200_000
  const cases = {
    nested: head + 'css`${'.repeat(n) + '}`'.repeat(n),
    calls: head + 'styled('.repeat(n) + ')'.repeat(n),
    objects: head + 'css({a:'.repeat(n) + '})'.repeat(n),
    regex: head + '=/['.repeat(n),
    escapes: `${head}"${'\\"'.repeat(n)}`,
    imports: `import${' '.repeat(n)}from 'lit'`
  }
  for (const [name, text] of Object.entries(cases)) {
    const from = performance.now()
    styles(text)
    assert.ok(performance.now() - from < 5000, name)
  }
})
