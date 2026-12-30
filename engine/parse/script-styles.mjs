/*
 * Finds the styles written inside JavaScript and TypeScript and gives them in the shape of parse/css.mjs, so the CSS rules and `review`
 * read them like a stylesheet: tagged templates and style objects of styled-components, Emotion, Linaria, Goober and Lit,
 * vanilla-extract and StyleX. A name counts only when the file imports it from one of those packages, so a function that
 * happens to be called css or style is left alone. An interpolation becomes a variable ($xxx) of the same length and an
 * object value that is not a literal becomes $value: both read as "decided elsewhere", never as a finding. Each part of the
 * file is read a fixed number of times, and it must import nothing from Node.js.
 * hasScriptStyles: A quick answer for most files: whether one of the packages is imported at all.
 * parseScriptStyles: { blocks, text }: the blocks (see parseCss), and the file with everything blanked but the CSS of its
 * templates, every position kept. Null when there are no styles.
 * themeObject: The literal values of the theme in a tailwind.config file as { 'colors.brand.500': '#...' }, with theme.extend merged in.
 * scan: The code with strings, comments and templates blanked, the partner of every bracket, and the templates with their
 * interpolations.
 */
import { parseCss } from './css.mjs'

const STYLED = { default: 'styled', styled: 'styled', css: 'css', keyframes: 'keyframes', createGlobalStyle: 'global', injectGlobal: 'global', glob: 'global' }
const VANILLA = { style: 'css', globalStyle: 'selector', keyframes: 'keyframes', styleVariants: 'each', recipe: 'recipe' }
const STYLEX = { create: 'each', keyframes: 'keyframes' }
const PACKAGES = [
  [/^(?:styled-components(?:\/\w+)?|goober|@linaria\/\w+|@emotion\/(?:styled|react|css)(?:\/macro)?)$/, STYLED],
  [/^(?:lit|lit-element|@lit\/reactive-element)$/, { css: 'css' }],
  [/^@vanilla-extract\/(?:css|recipes)$/, VANILLA],
  [/^@stylexjs\/stylex$/, STYLEX]
]
const ANY = /['"](?:styled-components|goober|@linaria\/|@emotion\/|lit['"]|lit-element|@lit\/reactive-element|@vanilla-extract\/|@stylexjs\/stylex)/
const IMPORT = /\bfrom\s{0,20}['"]([^'"\n]{1,200})['"]/g
const UNITLESS =
  /^(?:animation-iteration-count|aspect-ratio|column-count|columns|fill-opacity|flex|flex-grow|flex-shrink|font-weight|grid-(?:area|row|column)(?:-start|-end)?|line-clamp|-webkit-line-clamp|line-height|opacity|order|orphans|scale|stroke-opacity|tab-size|widows|z-index|zoom)$/
const DEEPEST = 32

export const hasScriptStyles = (text) => ANY.test(text)

export function scan(text) {
  const partner = new Map()
  const templates = []
  const out = []
  const open = []
  let plain = 0
  let wasted = 0
  let last = ''
  let i = 0
  const blank = (from, to) => {
    out.push(text.slice(plain, from), text.slice(from, to).replace(/[^\n]/g, ' '))
    plain = to
  }
  const template = (at) => {
    let j = at
    while (j < text.length) {
      if (text[j] === '\\') j += 2
      else if (text[j] === '`') {
        const t = open.pop()
        t.end = j
        blank(at, j)
        last = '`'
        return j + 1
      } else if (text[j] === '$' && text[j + 1] === '{') {
        blank(at, j)
        open.at(-1).holes.push([j, -1])
        open.push({ bracket: '{', at: j + 1, hole: true })
        last = '{'
        return j + 2
      } else j++
    }
    blank(at, text.length)
    return text.length
  }
  while (i < text.length) {
    const c = text[i]
    if (c === '/' && (text[i + 1] === '/' || text[i + 1] === '*')) {
      const end = text[i + 1] === '/' ? text.indexOf('\n', i) : text.indexOf('*/', i + 2)
      const to = end === -1 ? text.length : text[i + 1] === '/' ? end : end + 2
      blank(i, to)
      i = to
    } else if (c === '"' || c === "'" || (c === '/' && /[(,=:[!&|?{};]|^$/.test(last) && text[i + 1] !== '>')) {
      let j = i + 1
      let set = false
      while (j < text.length && text[j] !== '\n' && (text[j] !== c || set)) {
        if (c === '/' && text[j] === '[') set = true
        if (text[j] === ']') set = false
        j += text[j] === '\\' ? 2 : 1
      }
      if (text[j] === c) {
        blank(i + 1, j)
        i = j + 1
      } else {
        wasted += j - i
        i = wasted > 4 * text.length ? j : i + 1
      }
      last = c
    } else if (c === '`') {
      const t = { start: i, end: -1, holes: [], deep: open.length > 2 * DEEPEST }
      open.push(t)
      templates.push(t)
      i = template(i + 1)
    } else {
      if ('([{'.includes(c)) open.push({ bracket: c, at: i })
      else if (')]}'.includes(c)) {
        const o = open.at(-1)
        if (o?.bracket && '([{'.indexOf(o.bracket) === ')]}'.indexOf(c)) {
          open.pop()
          partner.set(o.at, i)
          partner.set(i, o.at)
          if (o.hole) {
            open.at(-1).holes.at(-1)[1] = i + 1
            i = template(i + 1)
            continue
          }
        }
      }
      if (!/\s/.test(c)) last = c
      i++
    }
  }
  out.push(text.slice(plain))
  return { code: out.join(''), partner, templates: templates.filter((t) => t.end !== -1 && !t.deep) }
}

function importsOf(text) {
  const names = new Map()
  const spaces = new Map()
  let emotion = false
  for (const m of text.matchAll(IMPORT)) {
    const roles = PACKAGES.find(([re]) => re.test(m[1]))?.[1]
    const head = roles ? text.slice(Math.max(0, m.index - 2000), m.index) : ''
    const start = head.lastIndexOf('import')
    if (start === -1) continue
    if (/^@emotion\/react/.test(m[1])) emotion = true
    const list = head.slice(start + 6).replace(/^\s+type\s/, ' ')
    const space = /\*\s*as\s+([\w$]+)/.exec(list)
    if (space) spaces.set(space[1], roles)
    const first = /^\s*([\w$]+)/.exec(list)
    if (first && roles.default) names.set(first[1], roles.default)
    if (first && roles === STYLEX) spaces.set(first[1], roles)
    for (const part of (/\{([^}]*)\}/.exec(list)?.[1] || '').split(',')) {
      const [, from, to] = /^\s*(?:type\s+)?([\w$]+)(?:\s+as\s+([\w$]+))?\s*$/.exec(part) || []
      if (from && Object.hasOwn(roles, from)) names.set(to || from, roles[from])
    }
  }
  return { names, spaces, emotion: emotion || /@jsxImportSource\s+@emotion\/react/.test(text) }
}

const kebab = (key) =>
  key.startsWith('--') ? key : key.replace(/^(?:Webkit|Moz|Ms|O)(?=[A-Z])/, (p) => `-${p.toLowerCase()}`).replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)

const hole = (length) => `$${'x'.repeat(Math.max(0, length - 1))}`

function reader(text) {
  const { code, partner, templates } = scan(text)
  const byStart = new Map(templates.map((t) => [t.start, t]))

  const skip = (i) => {
    let at = i
    while (at < code.length && /\s/.test(code[at])) at++
    return at
  }
  const cssOf = (t) => {
    const parts = []
    let from = t.start + 1
    for (const [a, b] of t.holes) {
      const alone = /(?:^|[\n;{}])\s*$/.test(text.slice(Math.max(from, a - 200), a)) && /^\s*(?:[\n;}]|$)/.test(text.slice(b, Math.min(t.end, b + 200)))
      parts.push(text.slice(from, a), alone ? ' '.repeat(b - a) : hole(b - a))
      from = b
    }
    parts.push(text.slice(from, t.end))
    return parts.join('')
  }

  const literalAt = (from, to) => {
    const t = byStart.get(skip(from))
    if (t) return t.end + 1 >= from + text.slice(from, to).trimEnd().length ? cssOf(t).replace(/\s+/g, ' ').trim() : null
    if (to - from > 1000) return null
    const raw = text
      .slice(from, to)
      .trim()
      .replace(/\s+as\s+const$/, '')
    const quoted = /^(['"])([^\n]*)\1$/.exec(raw)
    if (quoted && !quoted[2].includes(quoted[1])) return quoted[2]
    return /^-?\d*\.?\d+$/.test(raw) ? Number(raw) : null
  }

  const members = (from) => {
    const end = partner.get(from)
    const list = []
    let i = from + 1
    while (i < end) {
      i = skip(i)
      if (i >= end) break
      const start = i
      let colon = -1
      while (i < end && code[i] !== ',') {
        if (code[i] === ':' && colon === -1) colon = i
        i = '([{'.includes(code[i]) && partner.has(i) ? partner.get(i) + 1 : i + 1
      }
      list.push({ start, colon, end: Math.min(i, end) })
      i++
    }
    return list
  }

  const keyOf = (m) => {
    if (m.colon === -1) return null
    const raw = text.slice(m.start, m.colon).trim()
    if (/^[\w$]+$/.test(raw)) return raw
    if (raw.startsWith('[')) return literalAt(m.start + 1, partner.get(m.start) ?? m.colon) ?? '$name'
    const value = literalAt(m.start, m.colon)
    return typeof value === 'string' ? value : null
  }

  return { code, partner, byStart, skip, cssOf, literalAt, members, keyOf }
}

export function themeObject(text) {
  const { code, partner, skip, literalAt, members, keyOf } = reader(text)
  const found = {}
  const visit = (from, names, depth) => {
    if (depth > 6 || !partner.has(from)) return
    for (const m of members(from)) {
      const key = keyOf(m)
      if (!key) continue
      const at = skip(m.colon + 1)
      const path = key === 'extend' && depth === 0 ? names : [...names, key]
      if (code[at] === '{') visit(at, path, depth + 1)
      else {
        const first = code[at] === '[' && partner.has(at) ? members(at)[0] : { start: at, end: m.end }
        const value = first ? literalAt(first.start, first.end) : null
        if (value !== null) found[path.join('.')] = String(value)
      }
    }
  }
  const theme = /(?<![\w$.])theme\s*:\s*(?=\{)/.exec(code)
  if (theme) visit(theme.index + theme[0].length, [], 0)
  return found
}

export function parseScriptStyles(text, lineOf) {
  if (!hasScriptStyles(text)) return null
  const { names, spaces, emotion } = importsOf(text)
  if (!names.size && !spaces.size && !emotion) return null
  const { code, partner, byStart, skip, cssOf, literalAt, members, keyOf } = reader(text)
  const blocks = []
  const kept = []

  const roleAt = (root, member) => (spaces.has(root) ? spaces.get(root)[member] : names.get(root))

  const block = (prelude, parents, at) => ({
    prelude,
    parents,
    decls: [],
    line: lineOf(at),
    open: at + 1,
    atRule: prelude.startsWith('@') ? prelude.slice(1).split(/[\s(]/)[0].toLowerCase() : null
  })

  const readObject = (from, target, depth = 0) => {
    if (depth > DEEPEST || !partner.has(from)) return
    for (const m of members(from)) {
      const key = keyOf(m)
      if (!key) continue
      const at = skip(m.colon + 1)
      const inside = [...target.parents, target.prelude].filter((p) => p !== null)
      const nested = (prelude, start) => {
        const b = block(prelude, inside.length < DEEPEST ? inside : [], m.start)
        blocks.push(b)
        readObject(start, b, depth + 1)
      }
      if (code[at] === '{' && partner.has(at)) {
        const inner = members(at).map((x) => ({ ...x, key: keyOf(x), at: skip(x.colon + 1) }))
        if (key === 'vars') continue
        if (key === 'selectors' || key === '@media' || key === '@supports' || key === '@container' || key === '@layer') {
          for (const x of inner) if (x.key && code[x.at] === '{') nested(key === 'selectors' ? x.key : `${key} ${x.key}`, x.at)
        } else if (inner.some((x) => x.key === 'default')) {
          for (const x of inner) {
            if (!x.key) continue
            if (x.key === 'default') declare(target, key, x)
            else {
              const b = block(x.key.startsWith(':') ? `&${x.key}` : x.key, inside, x.start)
              blocks.push(b)
              declare(b, key, x)
            }
          }
        } else nested(/^::?[\w-]/.test(key) ? `&${key}` : key, at)
      } else if (/^(?:--)?[A-Za-z-][\w-]*$/.test(key)) declare(target, key, { ...m, at })
    }
  }

  const declare = (target, key, m) => {
    const prop = kebab(key)
    let value = code[m.at] === '[' ? null : literalAt(m.at, m.end)
    if (typeof value === 'number') value = value === 0 || UNITLESS.test(prop) || prop.startsWith('--') ? String(value) : `${value}px`
    if (value === null || value === '') value = '$value'
    const important = /!\s*important\s*$/i.test(value)
    if (important) value = value.replace(/!\s*important\s*$/i, '').trim()
    target.decls.push({ prop, value, important, line: lineOf(m.start), start: m.start, end: m.end })
  }

  const readRoot = (prelude, from) => {
    const b = block(prelude, [], from)
    if (prelude !== null) blocks.push(b)
    readObject(from, b)
  }

  const objectsIn = (from) => {
    const list = []
    const end = partner.get(from)
    let i = from + 1
    while (i < end) {
      i = skip(i)
      const start = i
      if (code[i] === '{') list.push(i)
      else if (code[i] === '[' && partner.has(i))
        list.push(
          ...members(i)
            .map((m) => m.start)
            .filter((x) => code[x] === '{')
        )
      while (i < end && code[i] !== ',') {
        if (code[i] === '=' && code[i + 1] === '>') {
          const body = skip(i + 2)
          if (code[body] === '(' && code[skip(body + 1)] === '{') list.push(skip(body + 1))
        }
        i = '([{'.includes(code[i]) && partner.has(i) ? partner.get(i) + 1 : i + 1
      }
      i = Math.max(i + 1, start + 1)
    }
    return list
  }

  const readCall = (role, tag, from) => {
    const objects = objectsIn(from)
    if (role === 'styled' || role === 'css' || role === 'global') for (const at of objects) readRoot(role === 'styled' ? tag : '.styles', at)
    else if (role === 'keyframes') for (const at of objects) readRoot('@keyframes styles', at)
    else if (role === 'selector') {
      const comma = members(from)[0]?.end
      const selector = comma ? literalAt(from + 1, comma) : null
      for (const at of objects) readRoot(typeof selector === 'string' ? selector : '.styles', at)
    } else if (role === 'each' || role === 'recipe') {
      for (const at of objects)
        for (const m of members(at)) {
          const value = skip(m.colon + 1)
          if (role === 'each' || keyOf(m) === 'base') {
            if (code[value] === '{') readRoot(`.${keyOf(m) || 'styles'}`, value)
            else if (code[value] === '[') for (const x of members(value)) if (code[x.start] === '{') readRoot(`.${keyOf(m) || 'styles'}`, x.start)
          } else if (keyOf(m) === 'variants' && code[value] === '{') {
            for (const group of members(value)) {
              const g = skip(group.colon + 1)
              if (code[g] === '{') for (const v of members(g)) if (code[skip(v.colon + 1)] === '{') readRoot(`.${keyOf(v) || 'styles'}`, skip(v.colon + 1))
            }
          }
        }
    }
  }

  const readTemplate = (role, tag, t) => {
    const css = cssOf(t)
    const root = role === 'global' ? null : { prelude: role === 'keyframes' ? '@keyframes styles' : role === 'styled' ? tag : '.styles', at: t.start }
    blocks.push(...parseCss(css, { offset: t.start + 1, lineOf, scss: true, root }).blocks)
    kept.push([t.start + 1, css])
  }

  for (const m of code.matchAll(/(?<![\w$.])([A-Za-z_$][\w$]*)/g)) {
    if (!names.has(m[1]) && !spaces.has(m[1])) continue
    let i = m.index + m[1].length
    let member = null
    let component = null
    let wrapped = -1
    let call = -1
    for (let steps = 0; steps < 20; steps++) {
      i = skip(i)
      if (code[i] === '.' || (code[i] === '?' && code[i + 1] === '.')) {
        const name = /^\??\.\s*([\w$]+)/.exec(code.slice(i, i + 80))
        if (!name) break
        if (name[1] !== 'attrs' && name[1] !== 'withConfig') member ??= name[1]
        i += name[0].length
        call = -1
      } else if (code[i] === '<') {
        let depth = 0
        const from = i
        while (i < code.length && i - from < 1000) {
          if (code[i] === '<') depth++
          if (code[i] === '>' && code[i - 1] !== '=') depth--
          i = '([{'.includes(code[i]) && partner.has(i) ? partner.get(i) + 1 : i + 1
          if (depth === 0) break
        }
        if (depth !== 0) break
      } else if (code[i] === '(' && partner.has(i)) {
        if (names.get(m[1]) === 'styled' && !member && wrapped === -1) {
          wrapped = i
          component = text.slice(i + 1, i + 200).trim()
        }
        call = i
        i = partner.get(i) + 1
      } else break
    }
    const role = roleAt(m[1], member)
    if (!role) continue
    const tag = member && role === 'styled' ? member : /^['"]([\w-]+)['"]/.exec(component ?? '')?.[1] || `.${/^[\w$]+/.exec(component || '')?.[0] || 'styles'}`
    if (byStart.has(i)) readTemplate(role, tag, byStart.get(i))
    else if (call !== -1 && call !== wrapped) readCall(role, tag, call)
  }
  if (emotion) for (const m of code.matchAll(/\scss=\{\s*(?=\{)/g)) if (partner.has(m.index + m[0].length)) readRoot('.styles', m.index + m[0].length)

  if (!blocks.length) return null
  kept.sort((a, b) => a[0] - b[0])
  let from = 0
  const masked = []
  for (const [at, css] of kept) {
    if (at < from) continue
    masked.push(text.slice(from, at).replace(/[^\n]/g, ' '), css)
    from = at + css.length
  }
  masked.push(text.slice(from).replace(/[^\n]/g, ' '))
  return { blocks: blocks.sort((a, b) => a.open - b.open), text: masked.join('') }
}
