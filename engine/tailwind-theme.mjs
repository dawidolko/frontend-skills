/*
 * Resolves the named classes of Tailwind CSS (p-4, text-sm, bg-brand) to the values behind them, for the inventory of `review`. The
 * scales start from Tailwind's defaults and are replaced by what the project writes in @theme (version 4) or in the theme
 * of tailwind.config.js or .ts (version 3). A colour of Tailwind's own palette keeps its name, because only the project's
 * colours say something about the project. It must import nothing from Node.js.
 * tailwindTheme: A function from a class without its variants to { group, value }, or null when it sets nothing the inventory
 * counts; null instead of a function when the project does not use Tailwind.
 */
import { parseColour, toHex } from './colour.mjs'
import { LARGEST } from './core.mjs'
import { parseCss } from './parse/css.mjs'
import { themeObject } from './parse/script-styles.mjs'

const ENTRY = /@import\s+(?:url\()?["']tailwindcss|@tailwind\s|@theme\b/
const CONFIG = /(?:^|\/)tailwind\.config\.(?:js|ts)$/
const TEXT = { xs: 12, sm: 14, base: 16, lg: 18, xl: 20, '2xl': 24, '3xl': 30, '4xl': 36, '5xl': 48, '6xl': 60, '7xl': 72, '8xl': 96, '9xl': 128 }
const RADIUS = { xs: 2, sm: 4, md: 6, lg: 8, xl: 12, '2xl': 16, '3xl': 24, '4xl': 32 }
const FAMILY =
  /^(?:slate|gray|zinc|neutral|stone|mauve|olive|mist|taupe|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(?:50|[1-9]00|950)$/
const DISTANCE = /^-?(?:scroll-)?(?:[pm][xytrblse]?|gap(?:-[xy])?|space-[xy]|inset(?:-[xy])?|top|left|right|bottom|start|end)-([\w.-]+)$/
const COLOUR =
  /^(?:text|bg|border(?:-[xytrblse])?|ring(?:-offset)?|fill|stroke|outline|from|via|to|divide|decoration|accent|caret|placeholder|shadow)-([\w.-]+?)(?:\/[\w.[\]%]+)?$/
const V3 = { colors: 'color', fontSize: 'text', spacing: 'spacing', borderRadius: 'radius', zIndex: 'z', transitionDuration: 'duration' }

const px = (value) => {
  const m = /^(-?\d*\.?\d+)(px|rem|em)?$/.exec(value)
  return m ? Math.abs(Math.round(Number(m[1]) * (m[2] === 'rem' || m[2] === 'em' ? 16 : 1) * 100) / 100) : null
}

export function tailwindTheme({ files, read }) {
  const variables = new Map()
  const own = new Map()
  let used = false
  let old = false
  for (const f of files) {
    if (f.size > LARGEST) continue
    if (/^(?:css|scss|less)$/.test(f.kind)) {
      const text = read(f.path)
      if (ENTRY.test(text)) used = true
      if (/@tailwind\s/.test(text)) old = true
      if (!text.includes('--')) continue
      for (const b of parseCss(text, { scss: f.kind !== 'css' }).blocks)
        for (const d of b.decls) {
          if (!d.prop.startsWith('--')) continue
          if (b.atRule === 'theme') own.set(d.prop.slice(2), d.value)
          else if (!variables.has(d.prop)) variables.set(d.prop, d.value)
        }
    } else if (CONFIG.test(f.path)) {
      used = true
      old = true
      for (const [name, value] of Object.entries(themeObject(read(f.path)))) {
        const [group, ...rest] = name.split('.')
        if (Object.hasOwn(V3, group)) own.set([V3[group], ...rest.filter((r) => r !== 'DEFAULT')].join('-'), value)
      }
    }
  }
  if (!used) return null

  const resolve = (value, steps = 0) => {
    const m = /^(?:(?:hsl|rgb|oklch)a?\(\s*)?var\(\s*(--[\w-]+)\s*(?:,[^()]*)?\)(?:\s*\/\s*<alpha-value>\s*)?\)?$/.exec(value)
    if (!m || steps > 4) return value
    const next = variables.get(m[1]) ?? own.get(m[1].slice(2))
    if (next === undefined) return value
    const wrap = /^((?:hsl|rgb|oklch)a?\()/.exec(value)?.[1]
    return resolve(wrap ? `${wrap}${next})` : next, steps + 1)
  }
  const get = (name) => (own.has(name) ? resolve(own.get(name)) : null)
  const step = px(get('spacing') ?? '0.25rem') ?? 4

  const length = (name, scale) => {
    const mine = get(name)
    if (mine !== null) return px(mine) === null ? mine : `${px(mine)}px`
    return scale === undefined ? null : `${scale}px`
  }

  return (token) => {
    const text = /^text-([\w-]+?)(?:\/[\w.[\]-]+)?$/.exec(token)
    if (text) {
      const size = length(`text-${text[1]}`, Object.hasOwn(TEXT, text[1]) ? TEXT[text[1]] : undefined)
      if (size) return { group: 'fontSizes', value: size }
    }
    const space = DISTANCE.exec(token)
    if (space) {
      const n = space[1]
      const value =
        get(`spacing-${n}`) !== null
          ? length(`spacing-${n}`)
          : /^\d+(?:\.\d+)?$/.test(n)
            ? `${Math.round(Number(n) * step * 100) / 100}px`
            : n === 'px'
              ? '1px'
              : null
      return value && value !== '0px' ? { group: 'distances', value } : null
    }
    const round = /^rounded(?:-(?:[trblse]|[tb][lr]|[se][se]))?(?:-(xs|sm|md|lg|xl|[2-9]xl|[\w-]+))?$/.exec(token)
    if (round) {
      if (round[1] === 'none' || round[1] === 'full') return null
      const name = round[1] ? `radius-${round[1]}` : 'radius'
      const base = round[1] ? (old && round[1] === 'sm' ? 2 : RADIUS[round[1]]) : 4
      const value = length(name, base)
      return value ? { group: 'radii', value } : null
    }
    const layer = /^-?z-(\d+)$/.exec(token)
    if (layer) return { group: 'layers', value: get(`z-${layer[1]}`) ?? layer[1] }
    const time = /^duration-(\d+)$/.exec(token)
    if (time) return { group: 'durations', value: get(`duration-${time[1]}`) ?? `${time[1]}ms` }
    const colour = COLOUR.exec(token)
    if (colour) {
      const mine = get(`color-${colour[1]}`)
      if (mine !== null) {
        const c = parseColour(mine)
        return { group: 'colours', value: c ? toHex(c) : colour[1] }
      }
      if (FAMILY.test(colour[1])) return { group: 'colours', value: colour[1] }
      if (colour[1] === 'white' || colour[1] === 'black') return { group: 'colours', value: colour[1] === 'white' ? '#ffffff' : '#000000' }
    }
    return null
  }
}
