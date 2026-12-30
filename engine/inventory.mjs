/*
 * Takes stock of the visual values a project uses, for `frontend-skills review`: font sizes, distances, colours, radii,
 * shadows, layers, durations, breakpoints and font families, each with how often and where first. It reads
 * stylesheets, <style> blocks, style attributes, styles written in scripts (parse/script-styles.mjs) and Tailwind classes, whose
 * names are resolved through the project's theme (tailwind-theme.mjs). Nothing here judges: a number is a reason to look, and the signals name habits that make pages look alike.
 * It must import nothing from Node.js.
 * takeInventory: { groups, signals } for files read through read(path). groups is { <name>: { values: [{ value,
 * uses, at }], uses, tokens } }, most used first; tokens counts the uses that go through a
 * variable or a named class; the value behind a named class is listed too, so uses is what is written by hand.
 * toPx: A px, rem or pt length as a number of pixels with the browser's default root size, or null.
 * nearColours: Pairs of colours a person can hardly tell apart, as [hex, hex, distance in OKLab].
 */
import { parseColour, toHex, toOklch } from './colour.mjs'
import { LARGEST } from './core.mjs'
import { literal } from './helpers.mjs'
import { parseCss } from './parse/css.mjs'
import { lineIndex, parseMarkup } from './parse/markup.mjs'
import { parseScriptStyles } from './parse/script-styles.mjs'
import { tailwindTheme } from './tailwind-theme.mjs'

const STYLES = new Set(['css', 'scss', 'less'])
const MARKUP = new Set(['html', 'angular', 'vue', 'svelte', 'astro', 'jsx'])
const SCRIPTS = new Set(['jsx', 'ts'])
export const GROUPS = ['fontSizes', 'distances', 'colours', 'radii', 'shadows', 'layers', 'durations', 'breakpoints', 'fonts']

const LENGTH = /(?<![\w.#-])-?\d*\.?\d+(?:px|rem|pt)\b/g
const TIME = /(?<![\w.-])\d*\.?\d+m?s\b/g
const COLOUR = /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|hwb|oklch|oklab)\([^()]*\)/gi
const VARIABLE = /var\(|\$[\w-]+|@[\w-]+/
const DISTANCE = /^(?:margin|padding|gap|row-gap|column-gap|inset|scroll-margin|scroll-padding)(?:-|$)/
const TAILWIND = {
  fontSizes: /^text-\[(-?[\d.]+(?:px|rem))\]$/,
  distances: /^-?(?:[pm][xytrblse]?|gap(?:-[xy])?|space-[xy]|inset(?:-[xy])?|top|left|right|bottom)-\[(-?[\d.]+(?:px|rem))\]$/,
  colours: /^(?:text|bg|border|ring|fill|stroke|outline|from|via|to)-\[(#[0-9a-f]{3,8}|(?:rgb|hsl|oklch)a?\([^\]]*\))\]$/i,
  radii: /^rounded(?:-[a-z]+)?-\[([\d.]+(?:px|rem))\]$/,
  layers: /^-?z-\[(-?\d+)\]$/,
  durations: /^duration-\[([\d.]+m?s)\]$/
}

export function toPx(value) {
  const m = /^(-?\d*\.?\d+)(px|rem|pt)$/.exec(value)
  return m ? Math.round(Number(m[1]) * { px: 1, rem: 16, pt: 4 / 3 }[m[2]] * 100) / 100 : null
}

const plainColour = (text) => {
  const c = parseColour(text)
  return c ? toHex(c) : null
}

const splitTop = (value) => {
  const out = ['']
  let depth = 0
  for (const c of value) {
    if (c === '(') depth++
    if (c === ')') depth--
    if (c === ',' && depth === 0) out.push('')
    else out[out.length - 1] += c
  }
  return out.map((s) => s.trim())
}

function readDeclaration(d, add) {
  const { prop, value } = d
  const defines = /^(?:--|\$|@)/.test(prop)
  const lengths = (group) => {
    if (VARIABLE.test(value)) add(group, null)
    for (const m of value.matchAll(LENGTH)) if (toPx(m[0]) !== 0) add(group, `${Math.abs(toPx(m[0]))}px`)
  }
  for (const m of value.replace(/url\([^)]*\)/g, '').matchAll(COLOUR)) if (plainColour(m[0])) add('colours', plainColour(m[0]))
  if (defines) return
  if (/^(?:color|background|background-color|fill|stroke|outline-color|border(?:-\w+)*-color|border)$/.test(prop) && VARIABLE.test(value)) add('colours', null)
  if (prop === 'font-size') {
    if (/^clamp\(/.test(value)) add('fontSizes', value.replace(/\s+/g, ' '))
    else lengths('fontSizes')
  } else if (prop === 'font') {
    const size = /(?:^|\s)(\d*\.?\d+(?:px|rem|pt))(?:\s*\/|\s)/.exec(value)
    if (size) add('fontSizes', `${toPx(size[1])}px`)
  } else if (DISTANCE.test(prop)) lengths('distances')
  else if (/^border-(?:[a-z]+-)*radius$/.test(prop)) lengths('radii')
  else if (prop === 'box-shadow' && value !== 'none') add('shadows', VARIABLE.test(value) && !/\d(?:px|rem)/.test(value) ? null : value.replace(/\s+/g, ' '))
  else if (prop === 'z-index' && value !== 'auto') add('layers', VARIABLE.test(value) ? null : value)
  else if (/^(?:transition|animation)(?:-duration)?$/.test(prop)) {
    if (VARIABLE.test(value)) add('durations', null)
    for (const part of splitTop(value)) {
      const t = part.match(TIME)?.[0]
      if (t && Number.parseFloat(t) > 0) add('durations', t.endsWith('ms') ? t : `${Math.round(Number.parseFloat(t) * 1000)}ms`)
    }
  }
  if (prop === 'font-family' || prop === 'font') {
    const family = splitTop(value)[0].replace(/^.*?(?:px|rem|em|%|\/[\d.]+)\s+(?=\S)/, '')
    if (!/^(?:inherit|initial|unset|var\(|\$|@)/.test(family) && /[a-z]/i.test(family)) add('fonts', family.replace(/["']/g, ''))
  }
}

const hueOf = (text) => {
  const c = parseColour(text)
  const o = c && toOklch(c)
  return o && o.c > 0.08 ? o.h : null
}
const cool = (h) => h !== null && h >= 255 && h <= 325

export function takeInventory({ files, read }) {
  const found = Object.fromEntries(GROUPS.map((g) => [g, new Map()]))
  const tokens = Object.fromEntries(GROUPS.map((g) => [g, 0]))
  const handled = Object.fromEntries(GROUPS.map((g) => [g, 0]))
  const seen = { gradientText: [], coolGradient: [], glass: [], hoverScale: [], eyebrow: [], stockTheme: [] }
  const theme = tailwindTheme({ files, read })
  for (const file of files) {
    if (file.size > LARGEST || !(STYLES.has(file.kind) || MARKUP.has(file.kind) || SCRIPTS.has(file.kind))) continue
    const text = read(file.path)
    const at = (line) => `${file.path}:${line}`
    const adder = (line) => (group, value, named) => {
      if (value === null || named) tokens[group]++
      if (value === null) return
      const v = found[group].get(value) || { value, uses: 0, at: at(line) }
      v.uses++
      if (named) handled[group]++
      found[group].set(value, v)
    }
    const lineOf = lineIndex(text)
    let blocks = []
    if (STYLES.has(file.kind)) blocks = parseCss(text, { scss: file.kind !== 'css', lineOf }).blocks
    else if (SCRIPTS.has(file.kind)) blocks = parseScriptStyles(text, lineOf)?.blocks ?? []
    if (MARKUP.has(file.kind)) {
      const m = parseMarkup(text, file.kind)
      for (const st of m.styles)
        if (/^(?:css|scss|postcss|less)$/i.test(st.lang))
          for (const block of parseCss(text.slice(st.start, st.end), { offset: st.start, lineOf: m.line, scss: st.lang !== 'css' }).blocks) blocks.push(block)
      for (const el of m.elements) {
        const style = el.attrs.get('style')
        if (style && !style.dynamic)
          for (const part of style.value.split(';')) {
            const d = /^\s*([\w-]+)\s*:\s*(.+?)\s*$/.exec(part)
            if (d) readDeclaration({ prop: d[1].toLowerCase(), value: d[2] }, adder(style.line))
          }
        const names = literal(el.attrs.get('class'))
        if (names) readClasses(names.split(/\s+/).filter(Boolean), adder(el.line), at(el.line), seen, theme)
      }
    }
    for (const b of blocks) {
      if (/^@font-face/.test(b.prelude)) continue
      for (const d of b.decls) readDeclaration(d, adder(d.line))
      readSignals(b, at, seen)
    }
    for (const m of text.matchAll(/@media[^{;]*\{/g)) {
      const line = lineOf(m.index)
      for (const w of m[0].matchAll(/(?:width\s*(?::|[<>]=?)\s*|[^\w.])(\d*\.?\d+)(px|rem|em)\b/g))
        adder(line)('breakpoints', `${Math.round(Number(w[1]) * (w[2] === 'px' ? 1 : 16) * 100) / 100}px`)
    }
  }
  const groups = Object.fromEntries(
    GROUPS.map((g) => {
      const values = [...found[g].values()].sort((a, b) => b.uses - a.uses || (a.value < b.value ? -1 : 1))
      return [g, { values, uses: values.reduce((n, v) => n + v.uses, 0) - handled[g], tokens: tokens[g] }]
    })
  )
  return { groups, signals: signalsOf(seen, groups) }
}

function readClasses(names, add, at, seen, theme) {
  const bare = names.map((n) => n.replace(/^(?:[\w-]+(?:\[[^\]]*\])?:)+/, ''))
  for (const n of bare)
    for (const [group, re] of Object.entries(TAILWIND)) {
      const m = re.exec(n.replace(/_/g, ' '))
      if (!m) continue
      const value = group === 'colours' ? plainColour(m[1]) : (toPx(m[1]) ?? m[1])
      if (value !== null) add(group, typeof value === 'number' ? `${Math.abs(value)}px` : value)
    }
  if (theme)
    for (const n of bare) {
      const hit = theme(n)
      if (hit) add(hit.group, hit.value, true)
    }
  if (bare.includes('bg-clip-text')) seen.gradientText.push(at)
  if (bare.some((n) => /^from-(?:indigo|violet|purple|blue|fuchsia)-/.test(n)) && bare.some((n) => /^to-(?:indigo|violet|purple|blue|fuchsia|pink)-/.test(n)))
    seen.coolGradient.push(at)
  if (bare.some((n) => /^backdrop-blur/.test(n))) seen.glass.push(at)
  if (names.some((n) => /hover:scale-1/.test(n))) seen.hoverScale.push(at)
  if (bare.includes('uppercase') && bare.some((n) => /^tracking-(?:wide|\[)/.test(n))) seen.eyebrow.push(at)
}

function readSignals(b, at, seen) {
  const get = (...props) => b.decls.find((d) => props.includes(d.prop))
  const back = get('background', 'background-image')
  const clip = get('background-clip', '-webkit-background-clip')
  if (clip && /\btext\b/.test(clip.value) && /gradient/.test(back?.value || '')) seen.gradientText.push(at(clip.line))
  if (back && /gradient\(/.test(back.value) && [...back.value.matchAll(COLOUR)].filter((m) => cool(hueOf(m[0]))).length > 1)
    seen.coolGradient.push(at(back.line))
  const glass = get('backdrop-filter', '-webkit-backdrop-filter')
  if (glass && /blur/.test(glass.value)) seen.glass.push(at(glass.line))
  const move = get('transform', 'scale')
  if (/:hover/.test(b.prelude) && move && /(?:scale\(|^)1\.\d/.test(move.value)) seen.hoverScale.push(at(move.line))
  if (get('text-transform')?.value === 'uppercase' && Number.parseFloat(get('letter-spacing')?.value) > 0) seen.eyebrow.push(at(get('text-transform').line))
  if (/^0\.625rem$/.test(get('--radius')?.value || '') && /^oklch\(0\.205 0 0\)$/.test(get('--primary')?.value || ''))
    seen.stockTheme.push(at(get('--primary').line))
}

function signalsOf(seen, groups) {
  const out = []
  const push = (id, places, least, text) => {
    if (places.length >= least) out.push({ id, uses: places.length, at: places[0], text })
  }
  push('stock-theme', seen.stockTheme, 1, 'The colours and the radius of the shadcn/ui starter are unchanged.')
  push('cool-gradient', seen.coolGradient, 1, 'A gradient from blue or indigo to purple.')
  push('gradient-text', seen.gradientText, 1, 'Text filled with a gradient.')
  push('glass', seen.glass, 3, 'Blurred glass behind several elements.')
  push('hover-scale', seen.hoverScale, 3, 'Several elements grow under the pointer.')
  push('eyebrow', seen.eyebrow, 3, 'Small spaced capitals as a label in several places.')
  const fonts = groups.fonts.values.filter((f) => !/^(?:system-ui|ui-|-apple|sans-serif|serif|monospace|BlinkMac|Segoe|Arial|Helvetica|icon)/i.test(f.value))
  if (fonts.length === 1 && /^(?:Inter|Geist|Roboto|Poppins)(?: Variable)?$/i.test(fonts[0].value))
    out.push({ id: 'one-stock-font', uses: fonts[0].uses, at: fonts[0].at, text: `${fonts[0].value} is the only typeface.` })
  const round = groups.radii.values[0]
  if (round && Number.parseFloat(round.value) >= 16 && round.uses >= 8 && round.uses / groups.radii.uses > 0.6)
    out.push({ id: 'one-large-radius', uses: round.uses, at: round.at, text: `Most corners have the same large radius, ${round.value}.` })
  return out
}

export function nearColours(values, limit = 0.02) {
  const list = values
    .filter((v) => /^#[0-9a-f]{6}$/.test(v.value))
    .map((v) => {
      const { l, c, h } = toOklch(parseColour(v.value))
      const turn = (h * Math.PI) / 180
      return { hex: v.value, l, x: c * Math.cos(turn), y: c * Math.sin(turn) }
    })
  const out = []
  for (let i = 0; i < list.length; i++)
    for (let j = i + 1; j < list.length; j++) {
      const [p, q] = [list[i], list[j]]
      const d = Math.hypot(p.l - q.l, p.x - q.x, p.y - q.y)
      if (d < limit) out.push([p.hex, q.hex, Math.round(d * 1000) / 1000])
    }
  return out.sort((a, b) => a[2] - b[2])
}
