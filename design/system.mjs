/*
 * From a reading of a brief to one design system: picks a style, a colour system and a type pairing from the library by
 * their moods and products, with the reasons, and works out sizes, spacing and controls. No randomness and no model: ties
 * are broken by a hash of the brief, so the same brief gives the same system and a similar one may give another.
 * choose: The best direction and, with it, others that share neither style, colours nor pairing.
 * buildSystem: Everything the files need for one direction. options: style, palette, type (ids), brand (a colour), name,
 * scheme ("light" or "dark").
 * clean: The name and the brief go into comments, HTML, JSON and Markdown. Every character that could begin or end something
 * there becomes a space; nothing is deleted, because what stands around a deleted character could join into a new mark.
 * KIN: A product without parts of its own in the library borrows those of its nearest relative.
 * LOUD: The moods that allow a page whose whole ground is a strong colour; without one the ground stays quiet.
 * LIBRARY: The parts by kind, for search and for the commands.
 */
import { parseColour, toHex } from '../engine/colour.mjs'
import { readBrief, weigh } from './brief.mjs'
import { CHARTS } from './data/charts.mjs'
import { COPY } from './data/copy.mjs'
import { PALETTES } from './data/palettes.mjs'
import { PATTERNS } from './data/patterns.mjs'
import { STYLES } from './data/styles.mjs'
import { FALLBACK, FONTS, PAIRINGS } from './data/type.mjs'
import { hueWord, measure, paletteFromBrand, resolvePalette, supports } from './palette.mjs'
import { SCENES } from './scenes.mjs'
import { css } from './text.mjs'

export const LIBRARY = { palette: PALETTES, type: PAIRINGS, style: STYLES, pattern: PATTERNS, chart: CHARTS, copy: COPY }

const PRODUCT_NAMES = {
  health: 'a clinic or a practice',
  shop: 'a shop',
  dashboard: 'a dashboard',
  trading: 'trading',
  docs: 'documentation',
  launch: 'a product page',
  stay: 'a place to stay',
  editorial: 'a magazine',
  admin: 'a back office',
  portfolio: 'a portfolio',
  restaurant: 'a restaurant',
  course: 'a course',
  language: 'a language course',
  money: 'money and accounts',
  cause: 'a charity',
  event: 'an event',
  civic: 'a public service',
  freight: 'transport',
  devtool: 'a developer tool',
  property: 'property',
  sale: 'homes for sale',
  sport: 'sport',
  media: 'audio and film'
}

const jitter = (text) => {
  let h = 2166136261
  for (const c of text) h = Math.imul(h ^ c.codePointAt(0), 16777619)
  return ((h >>> 0) % 1000) / 1000
}
const KIN = { trading: 'dashboard', language: 'course', sale: 'property' }
const LOUD = ['loud', 'bold', 'playful', 'festive', 'young', 'retro']
const has = (list, word) => list.split(' ').includes(word)

const suits = (fits, product) => has(fits, product) || has(fits, KIN[product])

const coloursOf = (p) => {
  const [paper, , accent, band, spark] = p.light
  return { strong: [hueWord(accent), hueWord(band), p.page === 'coloured' ? hueWord(paper) : hueWord(accent)], weak: [hueWord(spark), hueWord(paper)] }
}

function scoreStyle(s, r) {
  const { score, matched } = weigh(s.tags, r)
  return {
    score:
      score +
      (suits(s.fits, r.product) ? 3 : 0) +
      (r.scheme === 'dark' && has(s.pages, 'dark') ? 1.5 : 0) +
      (r.density === 'compact' ? (1 - s.shape.density) * 8 : 0),
    matched
  }
}

function scorePalette(p, r, style) {
  if (p.onRequest && !r.colours.includes(p.onRequest)) return null
  const { score, matched } = weigh(p.tags, r)
  const { strong, weak } = coloursOf(p)
  let total = score + (suits(p.fits, r.product) ? 2.5 : 0) + (has(style.pages, p.page) ? 1.5 : -1)
  if (r.scheme === 'dark') total += p.page === 'dark' ? 5 : -2
  if (r.scheme !== 'dark' && p.page === 'dark' && !has(style.pages, 'dark')) total -= 3
  if (p.page === 'coloured' && !r.colours.length && !LOUD.some((m) => r.asked.includes(m))) total -= 6
  for (const c of r.colours) total += strong.includes(c) ? 7 : weak.includes(c) ? 3 : 0
  for (const c of r.notColours) total -= strong.includes(c) || weak.includes(c) ? 10 : 0
  return { score: total, matched, asked: r.colours.filter((c) => strong.includes(c) || weak.includes(c)) }
}

function scoreType(t, r, style) {
  const { score, matched } = weigh(t.tags, r)
  return { score: score + (suits(t.fits, r.product) ? 2.5 : 0) + (has(style.type, FONTS[t.heading.family].kind) ? 2 : -1), matched }
}

const rank = (list, score, text) =>
  list
    .map((item) => ({ item, ...score(item) }))
    .filter((x) => x.score !== undefined)
    .map((x) => ({ ...x, score: x.score + jitter(text + x.item.id) }))
    .sort((a, b) => b.score - a.score)

const clean = (text, max) =>
  String(text)
    .replace(/[\p{Cc}\s*/`<>|[\]\\]+/gu, ' ')
    .trim()
    .slice(0, max)
    .trimEnd()

const byId = (list, id, what) => {
  const found = list.find((x) => x.id === id)
  if (!found) throw new Error(`there is no ${what} "${id}" in the library`)
  return found
}

export function choose(reading, options = {}, count = 3) {
  const text = reading.text.toLowerCase()
  const level = reading.size === 'large' ? 'AAA' : 'AA'
  const styles = rank(options.style ? [byId(STYLES, options.style, 'style')] : STYLES, (s) => scoreStyle(s, reading), text)
  const own = options.brand ? paletteFromBrand(options.brand) : null
  if (options.brand && !own) throw new Error(`"${options.brand}" is not a colour the engine reads`)
  const used = new Set()
  const out = []
  for (const s of styles) {
    if (out.length === count) break
    const palettes = own
      ? [{ item: own, matched: [], asked: [] }]
      : options.palette
        ? [byId(PALETTES, options.palette, 'colour system')].map((item) => ({ item, matched: [], asked: [], ...scorePalette(item, reading, s.item) }))
        : rank(PALETTES, (p) => scorePalette(p, reading, s.item) || {}, text)
    const types = rank(options.type ? [byId(PAIRINGS, options.type, 'type pairing')] : PAIRINGS, (t) => scoreType(t, reading, s.item), text)
    const palette = palettes.find((p) => (own || options.palette || !used.has(p.item.id)) && (own || options.palette || supports(p.item, level)))
    const type = types.find((t) => options.type || !used.has(t.item.id))
    used.add(palette.item.id).add(type.item.id)
    out.push({ style: s, palette, type, level })
  }
  return out
}

const rem = (px) => `${Number((px / 16).toFixed(4))}rem`

function sizes(reading, scene, pairing, style) {
  const base = { large: 20, medium: 18 }[reading.size] || (reading.density === 'compact' || scene.kind === 'app' ? 15 : 17)
  const ratio = scene.kind === 'app' ? 1.2 : pairing.ratio
  const least = reading.size === 'large' ? 17 : 13
  const at = (power) => Math.round(base * ratio ** power)
  const fluid = (px) => {
    const low = Math.min(48, Math.max(base * 1.25, px * 0.62))
    const slope = ((px - low) / (1280 - 360)) * 100
    return `clamp(${rem(low)}, ${rem(low - (slope / 100) * 360)} + ${slope.toFixed(2)}vw, ${rem(px)})`
  }
  const poster = style.shape.hero === 'poster'
  const display = poster ? Math.min(150, at(7)) : Math.min(76, Math.max(54, at(4.8)))
  return {
    base,
    ratio,
    steps: [
      ['xs', Math.max(least, Math.round(base * 0.8))],
      ['sm', Math.max(least + 1, Math.round(base * 0.9))],
      ['base', base],
      ['lg', at(0.7)],
      ['xl', at(1.4)],
      ['2xl', at(2.5)],
      ['3xl', Math.min(56, at(3.6))],
      ['display', scene.kind === 'app' ? at(3.2) : display]
    ].map(([name, px]) => ({ name, px, css: px > base * 1.7 ? fluid(px) : rem(px) }))
  }
}

const list = (words) => (words.length < 2 ? words.join('') : `${words.slice(0, -1).join(', ')} and ${words.at(-1)}`)

function because(reading, pick, brand) {
  const product = PRODUCT_NAMES[reading.product]
  const said = new Set()
  const asked = (matched) => {
    const own = matched.filter((m) => reading.asked.includes(m))
    const words = own.length ? own : matched.slice(0, 2)
    if (words.every((m) => said.has(m))) return ''
    for (const m of words) said.add(m)
    return own.length ? `You asked for ${list(own)}.` : `It is ${list(words)}, which suits ${product}.`
  }
  const reasons = [
    { part: 'style', text: `${asked(pick.style.matched)} ${pick.style.item.use}`.trim() },
    {
      part: 'palette',
      text: brand
        ? pick.palette.item.why
        : `${pick.palette.asked?.length ? `You named ${list(pick.palette.asked)}.` : asked(pick.palette.matched)} ${pick.palette.item.why}`.trim()
    },
    { part: 'type', text: `${asked(pick.type.matched)} ${pick.type.item.why}`.trim() }
  ]
  if (reading.size === 'large')
    reasons.push({
      part: 'reading',
      text: 'For older or low-vision readers: text from 20 px, controls from 52 px, and 7:1 contrast for running text (WCAG AAA) instead of 4.5:1.'
    })
  if (reading.size === 'medium') reasons.push({ part: 'reading', text: 'For children: text from 18 px and controls from 48 px.' })
  if (reading.density === 'compact')
    reasons.push({ part: 'density', text: 'You asked for a dense screen: 15 px text and tighter spacing, but controls stay at least 36 px high.' })
  return reasons
}

export function buildSystem(brief, options = {}) {
  const reading = readBrief(clean(brief, 300))
  if (options.scheme) reading.scheme = options.scheme
  const picks = options.pick ? [options.pick] : choose(reading, options, 1)
  const pick = picks[0]
  const [style, palette, type] = [pick.style.item, pick.palette.item, pick.type.item]
  const scene = SCENES[reading.product]
  const colours = resolvePalette(palette, pick.level)
  const compact = reading.density === 'compact' || scene.kind === 'app'
  const step = 4 * style.shape.density * (compact ? 0.9 : 1) * (reading.size === 'large' ? 1.1 : 1)
  const tight = style.shape.control > 100 ? 999 : style.shape.control
  const checked = Object.entries(colours).flatMap(([theme, roles]) => measure(roles, pick.level).map((m) => ({ theme, ...m })))
  return {
    name: clean(options.name || '', 60) || scene.brand,
    brief: reading.text,
    reading,
    scene,
    style,
    palette,
    type,
    level: pick.level,
    colours,
    hex: Object.fromEntries(
      Object.entries(colours).map(([theme, roles]) => [theme, Object.fromEntries(Object.entries(roles).map(([role, c]) => [role, toHex(parseColour(c))]))])
    ),
    scheme: reading.scheme || (palette.page === 'dark' ? 'dark' : 'light'),
    size: sizes(reading, scene, type, style),
    space: [1, 2, 3, 4, 6, 9, 14, 20].map((n, i) => ({ name: i + 1, px: Math.max(2, Math.round(n * step)) })),
    radius: style.shape.radius,
    control: tight,
    controlSmall: Math.min(tight, Math.max(2, Math.round(style.shape.radius * 0.5))),
    target: reading.size === 'large' ? 52 : reading.size === 'medium' ? 48 : compact ? 36 : 44,
    fonts: {
      heading: `${css(type.heading.family)}, ${FALLBACK[FONTS[type.heading.family].kind]}`,
      body: `${css(type.body.family)}, ${FALLBACK[FONTS[type.body.family].kind]}`,
      mono: `${css(type.mono)}, ${FALLBACK.mono}`
    },
    reasons: because(reading, pick, options.brand),
    checked,
    patterns: scene.patterns.map((id) => byId(PATTERNS, id, 'pattern')),
    charts: scene.charts.map((id) => byId(CHARTS, id, 'chart'))
  }
}
