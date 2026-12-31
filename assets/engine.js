/* frontend-skills 1.1.0, the audit engine for the browser. MIT, https://github.com/dawidolko/frontend-skills */
(() => { 'use strict';
const m = [];
m[0] = (() => { const e = {};
const DEEPEST = 32

function parseCss(text, { offset = 0, lineOf, scss = false, root = null } = {}) {
  const line = lineOf || ((i) => text.slice(0, i).split('\n').length)
  const blocks = []
  const stack = []
  const inside = new Map()
  if (root) {
    const atRule = root.prelude.startsWith('@') ? root.prelude.slice(1).split(/[\s(]/)[0].toLowerCase() : null
    const block = { prelude: root.prelude, parents: [], decls: [], line: line(root.at), open: offset, atRule }
    blocks.push(block)
    stack.push(block)
  }
  let buf = ''
  let bufStart = -1
  const s = text
  let i = 0
  const flushDecl = () => {
    const raw = buf.trim()
    if (raw && stack.length) {
      const colon = raw.indexOf(':')
      if (colon > 0 && !raw.startsWith('@')) {
        const prop = raw.slice(0, colon).trim().toLowerCase()
        let value = raw.slice(colon + 1).trim()
        const important = /!\s*important\s*$/i.test(value)
        if (important) value = value.replace(/!\s*important\s*$/i, '').trim()
        if (/^[-\w$@]+$/.test(prop))
          stack[stack.length - 1].decls.push({ prop, value, important, line: line(offset + bufStart), start: offset + bufStart, end: offset + i })
      }
    }
    buf = ''
    bufStart = -1
  }
  while (i < s.length) {
    const c = s[i]
    if (c === '/' && s[i + 1] === '*') {
      const e = s.indexOf('*/', i + 2)
      i = e === -1 ? s.length : e + 2
      continue
    }
    if (scss && c === '/' && s[i + 1] === '/' && s[i - 1] !== ':') {
      const e = s.indexOf('\n', i)
      i = e === -1 ? s.length : e
      continue
    }
    if (c === '"' || c === "'") {
      let j = i + 1
      while (j < s.length && s[j] !== c && s[j] !== '\n') j += s[j] === '\\' ? 2 : 1
      if (bufStart < 0) bufStart = i
      buf += s.slice(i, j + 1)
      i = j + 1
      continue
    }
    if (c === '#' && s[i + 1] === '{') {
      const e = s.indexOf('}', i)
      if (bufStart < 0) bufStart = i
      buf += s.slice(i, e === -1 ? s.length : e + 1)
      i = e === -1 ? s.length : e + 1
      continue
    }
    if (c === '{') {
      const prelude = buf.trim().replace(/\s+/g, ' ')
      const start = bufStart < 0 ? i : bufStart
      const outer = stack.at(-1)
      const parents = outer && stack.length < DEEPEST ? (inside.get(outer) ?? [...outer.parents, outer.prelude]) : []
      if (parents.length) inside.set(outer, parents)
      const block = {
        prelude,
        parents,
        decls: [],
        line: line(offset + start),
        open: offset + i + 1,
        atRule: prelude.startsWith('@') ? prelude.slice(1).split(/[\s(]/)[0].toLowerCase() : null
      }
      if (stack.length < DEEPEST) blocks.push(block)
      stack.push(block)
      buf = ''
      bufStart = -1
      i++
      continue
    }
    if (c === '}') {
      flushDecl()
      stack.pop()
      i++
      continue
    }
    if (c === ';') {
      flushDecl()
      i++
      continue
    }
    if (bufStart < 0 && !/\s/.test(c)) bufStart = i
    if (bufStart >= 0) buf += c
    i++
  }
  if (root) flushDecl()
  return { blocks }
}

function fullSelector(block) {
  let sel = ''
  for (const p of [...block.parents, block.prelude]) {
    if (p.startsWith('@')) continue
    sel = sel && p.includes('&') ? p.replace(/&/g, sel) : sel ? `${sel} ${p}` : p
  }
  return sel
}

return Object.assign(e, { parseCss, fullSelector }) })();
m[1] = (() => { const e = {};
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'keygen', 'link', 'meta', 'param', 'source', 'track', 'wbr'])
const RAW_TEXT = new Set(['script', 'style', 'textarea', 'title'])
const CLOSES_SELF = new Set(['li', 'p', 'option', 'tr', 'td', 'th', 'dt', 'dd'])
const EXPR_KEYWORDS = new Set([
  'return',
  'yield',
  'await',
  'case',
  'default',
  'else',
  'in',
  'of',
  'typeof',
  'void',
  'delete',
  'new',
  'do',
  'throw',
  'instanceof'
])
const NAME_START = /[A-Za-z_$]/
const JSX_NAME = /[\w$.:-]/
const WS = /\s/
const DEEPEST = 512

function lineIndex(text) {
  const starts = [0]
  for (let i = 0; i < text.length; i++) if (text.charCodeAt(i) === 10) starts.push(i + 1)
  return (index) => {
    let lo = 0
    let hi = starts.length - 1
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1
      if (starts[mid] <= index) lo = mid
      else hi = mid - 1
    }
    return lo + 1
  }
}

function normalizeAttr(raw, dialect) {
  let name = raw
  let dynamic = false
  let event = false
  if (dialect === 'jsx') {
    if (name === 'className') name = 'class'
    else if (name === 'htmlFor') name = 'for'
    return { name: name.toLowerCase(), dynamic, event: /^on[A-Z]/.test(raw) }
  }
  if (dialect === 'vue') {
    if (name.startsWith('v-bind:')) [name, dynamic] = [name.slice(7), true]
    else if (name.startsWith(':')) [name, dynamic] = [name.slice(1), true]
    else if (name.startsWith('v-on:')) [name, event] = [`on${name.slice(5)}`, true]
    else if (name.startsWith('@')) [name, event] = [`on${name.slice(1)}`, true]
    name = name.split('.')[0]
  } else if (dialect === 'svelte') {
    if (name.startsWith('on:')) [name, event] = [`on${name.slice(3).split('|')[0]}`, true]
    else if (name.startsWith('bind:')) [name, dynamic] = [name.slice(5), true]
    else if (/^on[a-z]/.test(name)) event = true
  } else if (dialect === 'angular') {
    if (/^\[\(.*\)\]$/.test(name)) [name, dynamic] = [name.slice(2, -2), true]
    else if (/^\[.*\]$/.test(name)) [name, dynamic] = [name.slice(1, -1).replace(/^attr\./, ''), true]
    else if (/^\(.*\)$/.test(name)) [name, event] = [`on${name.slice(1, -1).split('.')[0]}`, true]
    else if (name.startsWith('bind-')) [name, dynamic] = [name.slice(5), true]
    else if (name.startsWith('on-')) [name, event] = [`on${name.slice(3)}`, true]
  } else if (/^on[a-z]/.test(name)) event = true
  return { name: name.toLowerCase(), dynamic, event }
}

class Scan {
  constructor(text, dialect) {
    this.s = text
    this.dialect = dialect
    this.elements = []
    this.styles = []
    this.doctype = false
    this.paths = new Map()
    this.line = lineIndex(text)
  }

  makeElement(rawName, index, stack, dialect) {
    const parent = stack.length ? stack[stack.length - 1] : null
    const el = {
      name: /^[a-z]/.test(rawName) || dialect !== 'jsx' ? rawName.toLowerCase() : rawName,
      rawName,
      component: dialect !== 'html' && (/^[A-Z]/.test(rawName) || rawName.includes('.')),
      index,
      line: this.line(index),
      attrs: new Map(),
      spread: false,
      selfClosing: false,
      parent,
      ancestors: parent ? (this.paths.get(parent) ?? [...parent.ancestors, parent.name]) : [],
      dialect
    }
    if (parent) this.paths.set(parent, el.ancestors)
    this.elements.push(el)
    return el
  }

  addAttr(el, raw, value, dynamic, index, end) {
    const n = normalizeAttr(raw, el.dialect)
    if (!n.name) return
    if (!el.attrs.has(n.name))
      el.attrs.set(n.name, { name: n.name, raw, value, dynamic: dynamic || n.dynamic, event: n.event, line: this.line(index), start: index, end })
  }

  skipString(i, q) {
    const s = this.s
    i++
    while (i < s.length && s[i] !== q) {
      if (s[i] === '\\') i++
      else if (s[i] === '\n') return i
      i++
    }
    return i + 1
  }

  skipTemplate(i, stack) {
    const s = this.s
    i++
    while (i < s.length && s[i] !== '`') {
      if (s[i] === '\\') i += 2
      else if (s[i] === '$' && s[i + 1] === '{') i = this.scanJs(i + 2, true, stack)
      else i++
    }
    return i + 1
  }

  skipRegex(i) {
    const s = this.s
    let inClass = false
    i++
    while (i < s.length && s[i] !== '\n') {
      const c = s[i]
      if (c === '\\') i++
      else if (c === '[') inClass = true
      else if (c === ']') inClass = false
      else if (c === '/' && !inClass) {
        i++
        while (i < s.length && /[a-z]/i.test(s[i])) i++
        return i
      }
      i++
    }
    return i
  }

  scanJs(i, untilBrace, stack = []) {
    const s = this.s
    let expr = true
    let depth = 0
    while (i < s.length) {
      const c = s[i]
      if (WS.test(c)) {
        i++
        continue
      }
      if (c === '/' && s[i + 1] === '/') {
        const nl = s.indexOf('\n', i)
        i = nl === -1 ? s.length : nl
        continue
      }
      if (c === '/' && s[i + 1] === '*') {
        const e = s.indexOf('*/', i + 2)
        i = e === -1 ? s.length : e + 2
        continue
      }
      if (c === '"' || c === "'") {
        i = this.skipString(i, c)
        expr = false
        continue
      }
      if (c === '`') {
        i = this.skipTemplate(i, stack)
        expr = false
        continue
      }
      if (c === '/') {
        if (expr) {
          i = this.skipRegex(i)
          expr = false
        } else {
          i++
          expr = true
        }
        continue
      }
      if (c === '<' && expr && (NAME_START.test(s[i + 1] || '') || s[i + 1] === '>')) {
        const mark = this.elements.length
        const end = this.parseJsx(i, stack)
        if (end > 0) {
          i = end
          expr = false
          continue
        }
        this.elements.length = mark
        i++
        expr = true
        continue
      }
      if (c === '{' || c === '(' || c === '[') {
        if (c === '{') depth++
        i++
        expr = true
        continue
      }
      if (c === '}') {
        if (depth === 0 && untilBrace) return i + 1
        depth = Math.max(0, depth - 1)
        i++
        expr = true
        continue
      }
      if (c === ')' || c === ']') {
        i++
        expr = false
        continue
      }
      if (NAME_START.test(c)) {
        let j = i + 1
        while (j < s.length && /[\w$]/.test(s[j])) j++
        expr = EXPR_KEYWORDS.has(s.slice(i, j))
        i = j
        continue
      }
      if (/[0-9]/.test(c)) {
        while (i < s.length && /[\w.]/.test(s[i])) i++
        expr = false
        continue
      }
      if (c === '.' && s[i + 1] === '.' && s[i + 2] === '.') {
        i += 3
        expr = true
        continue
      }
      if ((c === '+' || c === '-') && s[i + 1] === c) {
        i += 2
        continue
      }
      i++
      expr = true
    }
    return i
  }

  parseJsx(i, stack) {
    const s = this.s
    const start = i
    i++
    let rawName = ''
    while (i < s.length && JSX_NAME.test(s[i])) rawName += s[i++]
    const el = rawName ? this.makeElement(rawName, start, stack, 'jsx') : null
    for (;;) {
      while (i < s.length && WS.test(s[i])) i++
      if (i >= s.length) return -1
      const c = s[i]
      if (c === '/' && s[i + 1] === '>') {
        if (el) el.selfClosing = true
        return i + 2
      }
      if (c === '>') {
        i++
        break
      }
      if (!el) return -1
      if (c === '{') {
        let j = i + 1
        while (WS.test(s[j] || '')) j++
        if (s.startsWith('...', j)) el.spread = true
        else if (s.startsWith('/*', j)) {
          const e = s.indexOf('*/', j)
          if (e === -1) return -1
          i = s.indexOf('}', e) + 1
          if (i === 0) return -1
          continue
        } else return -1
        i = this.scanJs(i + 1, true, stack)
        continue
      }
      if (!NAME_START.test(c)) return -1
      const at = i
      let name = ''
      while (i < s.length && /[\w$:.-]/.test(s[i])) name += s[i++]
      let j = i
      while (WS.test(s[j] || '')) j++
      if (s[j] !== '=') {
        this.addAttr(el, name, '', false, at, i)
        continue
      }
      j++
      while (WS.test(s[j] || '')) j++
      if (s[j] === '"' || s[j] === "'") {
        const e = s.indexOf(s[j], j + 1)
        if (e === -1) return -1
        this.addAttr(el, name, s.slice(j + 1, e), false, at, e + 1)
        i = e + 1
      } else if (s[j] === '{') {
        const e = this.scanJs(j + 1, true, [...stack, el])
        this.addAttr(el, name, s.slice(j + 1, e - 1).trim(), true, at, e)
        i = e
      } else if (s[j] === '<') {
        const e = this.parseJsx(j, [...stack, el])
        if (e < 0) return -1
        this.addAttr(el, name, '', true, at, e)
        i = e
      } else return -1
    }
    if (el) el.contentStart = i
    const inner = el ? [...stack, el] : stack
    while (i < s.length) {
      const c = s[i]
      if (c === '<' && s[i + 1] === '/') {
        let j = i + 2
        let close = ''
        while (j < s.length && JSX_NAME.test(s[j])) close += s[j++]
        while (WS.test(s[j] || '')) j++
        if (s[j] !== '>' || close !== rawName) return -1
        if (el) el.end = j + 1
        return j + 1
      }
      if (c === '<') {
        const e = this.parseJsx(i, inner)
        if (e < 0) return -1
        i = e
        continue
      }
      if (c === '{') {
        i = this.scanJs(i + 1, true, inner)
        continue
      }
      i++
    }
    return -1
  }

  skipBalanced(i) {
    const s = this.s
    let depth = 0
    while (i < s.length) {
      const c = s[i]
      if (c === '"' || c === "'" || c === '`') {
        i = c === '`' ? this.skipTemplate(i, []) : this.skipString(i, c)
        continue
      }
      if (c === '{') depth++
      else if (c === '}' && --depth === 0) return i + 1
      i++
    }
    return i
  }

  scanMarkup(i, end, dialect, stack = []) {
    const s = this.s
    while (i < end) {
      const c = s[i]
      if (dialect === 'vue' && c === '{' && s[i + 1] === '{') {
        const e = s.indexOf('}}', i + 2)
        i = e === -1 ? end : e + 2
        continue
      }
      if (c === '{' && dialect === 'svelte') {
        i = this.skipBalanced(i)
        continue
      }
      if (c === '{' && dialect === 'astro') {
        i = this.scanJs(i + 1, true, stack)
        continue
      }
      if (c !== '<') {
        i++
        continue
      }
      if (s.startsWith('<!--', i)) {
        const e = s.indexOf('-->', i + 4)
        i = e === -1 ? end : e + 3
        continue
      }
      if (s[i + 1] === '!' || s[i + 1] === '?') {
        if (/^<!doctype/i.test(s.slice(i, i + 9))) this.doctype = true
        const e = s.indexOf('>', i)
        i = e === -1 ? end : e + 1
        continue
      }
      if (s[i + 1] === '/') {
        const m = /^<\/([A-Za-z][\w:.-]*)\s*>/.exec(s.slice(i, i + 200))
        if (m) {
          const name = /^[A-Z]/.test(m[1]) && dialect !== 'html' ? m[1] : m[1].toLowerCase()
          for (let k = stack.length - 1; k >= 0; k--)
            if (stack[k].rawName === m[1] || stack[k].name === name) {
              stack[k].end = i + m[0].length
              stack.length = k
              break
            }
          i += m[0].length
        } else i++
        continue
      }
      if (!/[A-Za-z]/.test(s[i + 1] || '')) {
        i++
        continue
      }
      i = this.startTag(i, end, dialect, stack)
    }
  }

  startTag(i, end, dialect, stack) {
    const s = this.s
    const start = i
    i++
    let rawName = ''
    while (i < end && /[\w:.-]/.test(s[i])) rawName += s[i++]
    const lower = rawName.toLowerCase()
    if (stack.length && CLOSES_SELF.has(lower) && stack[stack.length - 1].name === lower) stack.pop()
    const el = this.makeElement(rawName, start, stack, dialect)
    if (dialect !== 'html' && /^[A-Z]/.test(rawName)) {
      el.name = rawName
      el.component = true
    }
    for (;;) {
      while (i < end && WS.test(s[i])) i++
      if (i >= end) return end
      const c = s[i]
      if (c === '>') {
        i++
        break
      }
      if (c === '/' && s[i + 1] === '>') {
        el.selfClosing = true
        return i + 2
      }
      if (c === '/') {
        i++
        continue
      }
      if (c === '{' && (dialect === 'svelte' || dialect === 'astro')) {
        const e = this.skipBalanced(i)
        const inner = s.slice(i + 1, e - 1).trim()
        if (inner.startsWith('...')) el.spread = true
        else if (/^[\w$]+$/.test(inner)) this.addAttr(el, inner, inner, true, i, e)
        i = e
        continue
      }
      const at = i
      let name = ''
      while (i < end && !/[\s/>="'=]/.test(s[i])) name += s[i++]
      if (!name) {
        i++
        continue
      }
      let j = i
      while (j < end && WS.test(s[j])) j++
      if (s[j] !== '=') {
        if ((dialect === 'vue' && (name === 'v-bind' || name === 'v-bind:')) || name === '{...$$restProps}') el.spread = true
        this.addAttr(el, name, '', false, at, i)
        continue
      }
      j++
      while (j < end && WS.test(s[j])) j++
      let value = ''
      let dynamic = false
      if (s[j] === '"' || s[j] === "'") {
        const e = s.indexOf(s[j], j + 1)
        const stop = e === -1 ? end : e
        value = s.slice(j + 1, stop)
        i = stop + 1
        if ((dialect === 'svelte' || dialect === 'astro') && /\{/.test(value)) dynamic = true
      } else if (s[j] === '{' && dialect !== 'html' && dialect !== 'vue') {
        const e = this.skipBalanced(j)
        value = s.slice(j + 1, e - 1).trim()
        dynamic = true
        i = e
      } else {
        let k = j
        while (k < end && !/[\s>]/.test(s[k])) k++
        value = s.slice(j, k)
        i = k
      }
      if (dialect === 'vue' && (name === 'v-bind' || name === ':')) el.spread = true
      this.addAttr(el, name, value, dynamic, at, i)
    }
    if (VOID.has(el.name)) return i
    if (RAW_TEXT.has(el.name)) {
      const re = new RegExp(`</${el.name}\\s*>`, 'ig')
      re.lastIndex = i
      const m = re.exec(s)
      const close = m && m.index < end ? m.index : end
      el.contentStart = i
      el.contentEnd = close
      if (el.name === 'title' || el.name === 'textarea') el.text = s.slice(i, close)
      if (el.name === 'style') this.styles.push({ start: i, end: close, lang: el.attrs.get('lang')?.value || 'css' })
      el.end = m && m.index < end ? close + m[0].length : end
      return el.end
    }
    el.contentStart = i
    if (stack.length < DEEPEST) stack.push(el)
    return i
  }
}

const blockRe = (tag) => new RegExp(`^<${tag}(\\s[^>]*)?>`, 'gm')

function parseMarkup(text, kind) {
  const scan = new Scan(text, kind === 'angular' ? 'angular' : kind)
  if (kind === 'jsx') {
    scan.scanJs(0, false, [])
  } else if (kind === 'vue') {
    const open = blockRe('template').exec(text)
    if (open) {
      const close = text.lastIndexOf('</template>')
      if (close > open.index) scan.scanMarkup(open.index + open[0].length, close, 'vue', [])
    }
    for (const m of text.matchAll(blockRe('style'))) {
      const close = text.indexOf('</style>', m.index)
      if (close === -1) break
      const lang = /lang=["']?(\w+)/.exec(m[1] || '')?.[1] || 'css'
      scan.styles.push({ start: m.index + m[0].length, end: close, lang })
    }
  } else if (kind === 'astro') {
    let start = 0
    const fm = /^\s*---\r?\n[\s\S]*?\n---/.exec(text)
    if (fm) start = fm.index + fm[0].length
    scan.scanMarkup(start, text.length, 'astro', [])
  } else {
    scan.scanMarkup(0, text.length, scan.dialect, [])
  }
  return { elements: scan.elements, styles: scan.styles, doctype: scan.doctype, line: scan.line }
}

return Object.assign(e, { VOID, lineIndex, parseMarkup }) })();
m[2] = (() => { const e = {};
const { parseCss } = m[0];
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

const hasScriptStyles = (text) => ANY.test(text)

function scan(text) {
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

function themeObject(text) {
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

function parseScriptStyles(text, lineOf) {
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
      else if (code[i] === '[' && partner.has(i)) for (const m of members(i)) if (code[m.start] === '{') list.push(m.start)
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
    for (const block of parseCss(css, { offset: t.start + 1, lineOf, scss: true, root }).blocks) blocks.push(block)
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

return Object.assign(e, { hasScriptStyles, scan, themeObject, parseScriptStyles }) })();
m[3] = (() => { const e = {};
const { parseCss } = m[0];
const { lineIndex, parseMarkup } = m[1];
const { parseScriptStyles } = m[2];
const MARKUP_KINDS = ['html', 'angular', 'vue', 'svelte', 'astro', 'jsx']
const STYLE_KINDS = ['css', 'scss', 'less']
const SCRIPT_KINDS = ['jsx', 'ts']

const IGNORE = /fs-ignore(?![\w-])([^\n]*)/

const ORDER = ['critical', 'serious', 'moderate', 'minor']

const CHECK_ERROR = 'tooling/check-error'
const LARGEST = 2 * 1024 * 1024

function sortFindings(findings) {
  const order = (s) => ORDER.indexOf(s)
  return findings.sort(
    (a, b) =>
      order(a.severity) - order(b.severity) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0) || (a.file < b.file ? -1 : a.file > b.file ? 1 : a.line - b.line)
  )
}

function fileContext(file, text, profile) {
  let markup = null
  let css = null
  const parse = () => {
    if (!markup) markup = MARKUP_KINDS.includes(file.kind) ? parseMarkup(text, file.kind) : { elements: [], styles: [], doctype: false, line: lineIndex(text) }
    return markup
  }
  return {
    file: file.path,
    kind: file.kind === 'ts' ? 'jsx' : file.kind,
    text,
    profile,
    elements(name) {
      const all = parse().elements
      if (!name) return all
      const names = Array.isArray(name) ? name : [name]
      return all.filter((e) => !e.component && names.includes(e.name))
    },
    get doctype() {
      return parse().doctype
    },
    lineOf(index) {
      return parse().line(index)
    },
    css() {
      if (css) return css
      if (STYLE_KINDS.includes(file.kind)) {
        css = parseCss(text, { scss: file.kind !== 'css', lineOf: lineIndex(text) }).blocks
      } else {
        const m = parse()
        css = []
        for (const st of m.styles) {
          if (!/^(css|scss|postcss|less)$/i.test(st.lang)) continue
          for (const block of parseCss(text.slice(st.start, st.end), { offset: st.start, lineOf: m.line, scss: st.lang !== 'css' }).blocks) css.push(block)
        }
      }
      return css
    }
  }
}

function styleContext(file, text, profile) {
  const lineOf = lineIndex(text)
  const styles = parseScriptStyles(text, lineOf)
  if (!styles) return null
  return { file: file.path, kind: 'scss', text: styles.text, profile, inScript: true, elements: () => [], doctype: false, lineOf, css: () => styles.blocks }
}

function ignoredAt(lines, line, id) {
  for (const l of [line, line - 1]) {
    const m = IGNORE.exec(lines[l - 1] || '')
    if (!m) continue
    const ids = m[1]
      .replace(/-->|\*\/|\}/g, ' ')
      .split(/[\s,]+/)
      .filter((x) => /^[a-z][a-z0-9]*\/[a-z0-9-]+$/.test(x))
    if (ids.length === 0 || ids.includes(id)) return true
  }
  return false
}

function activeChecks(checks, { profile = null, stack = new Set() } = {}) {
  const ignore = new Set(profile?.audit?.ignore || [])
  const helpers = profile?.helpers || {}
  return checks.filter(
    ({ rule }) => !ignore.has(rule.id) && (rule.stack.length === 0 || rule.stack.some((s) => stack.has(s))) && rule.requires.every((h) => helpers[h])
  )
}

function runChecks({ files, read, checks, only = null, profile = null, root = '.', facts = {} }) {
  const helpers = profile?.helpers || {}
  const findings = []
  const push = (rule, file, line, message, lines, fix) => {
    if (only && !only(file)) return
    if (lines && ignoredAt(lines, line, rule.id)) return
    findings.push({ id: rule.id, severity: rule.severity, file, line, message: message || rule.title, ...(fix ? { fix } : {}) })
  }

  const unchecked = (file, message) => findings.push({ id: CHECK_ERROR, severity: 'critical', file, line: 1, message })

  const run = (ctx, list, lines, fixes) => {
    const deep = []
    for (const { rule, impl } of list) {
      ctx.report = (at, message, fix) => {
        const line = typeof at === 'number' ? at : at?.line || 1
        push(rule, ctx.file, line, message, lines, fixes ? fix : undefined)
      }
      try {
        impl.check(ctx)
      } catch (err) {
        if (err instanceof RangeError && /call stack/i.test(err.message)) deep.push(rule.id)
        else unchecked(ctx.file, `${rule.id} failed: ${err.message}`)
      }
    }
    if (deep.length) {
      const named = `${deep.slice(0, 3).join(', ')}${deep.length > 3 ? ' and others' : ''}`
      unchecked(ctx.file, `Not checked by ${deep.length} rule${deep.length === 1 ? '' : 's'}: the code is nested too deeply to read (${named}).`)
    }
  }

  const perFile = checks.filter((c) => !c.project)
  for (const file of files) {
    if (only && !only(file.path)) continue
    const own = perFile.filter(({ rule }) => rule.applies.includes(file.kind === 'ts' ? 'jsx' : file.kind))
    const styling = SCRIPT_KINDS.includes(file.kind) ? perFile.filter(({ rule }) => rule.applies.includes('css')) : []
    if (own.length + styling.length === 0 || file.size > LARGEST) continue
    const text = read(file.path)
    const lines = text.split('\n')
    const shared = {
      helpers,
      imageSize: (src) => facts.imageSize?.(file.path, src) ?? null,
      imagesKeepRatio: () => facts.imagesKeepRatio?.() ?? false
    }
    run(Object.assign(fileContext(file, text, profile), shared), own, lines, true)
    let styles = null
    try {
      if (styling.length) styles = styleContext(file, text, profile)
    } catch (err) {
      unchecked(file.path, `The styles in this script were not checked: ${err.message}`)
    }
    if (styles) run(Object.assign(styles, shared), styling, lines, false)
  }

  for (const { rule, impl } of checks.filter((c) => c.project)) {
    const pctx = {
      root,
      files,
      profile,
      helpers,
      read,
      report(at, message) {
        push(rule, at.file || '.', at.line || 1, message, at.file ? read(at.file).split('\n') : null)
      }
    }
    try {
      impl.check(pctx)
    } catch (err) {
      unchecked('.', `${rule.id} failed: ${err.message}`)
    }
  }
  return sortFindings(findings)
}

return Object.assign(e, { MARKUP_KINDS, STYLE_KINDS, SCRIPT_KINDS, CHECK_ERROR, LARGEST, sortFindings, fileContext, activeChecks, runChecks }) })();
m[4] = (() => { const e = {};
const { runChecks } = m[3];
const STACKS = {
  html: ['web', 'html'],
  css: ['web'],
  scss: ['web', 'sass'],
  less: ['web', 'less'],
  jsx: ['web', 'react', 'typescript'],
  vue: ['web', 'vue', 'typescript'],
  svelte: ['web', 'svelte', 'typescript'],
  astro: ['web', 'astro', 'typescript'],
  angular: ['web', 'angular', 'typescript']
}
const NAMES = { jsx: 'pasted.tsx', angular: 'pasted.component.html' }

function snippetAudit(checks) {
  return function audit({ text, kind }) {
    const stack = new Set(STACKS[kind] || ['web'])
    const path = NAMES[kind] || `pasted.${kind}`
    const source = text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n')
    const fits = checks.filter(({ rule }) => rule.stack.length === 0 || rule.stack.some((s) => stack.has(s)))
    const single = fits.filter(({ rule, project }) => !project && rule.requires.length === 0 && rule.applies.includes(kind))
    const findings = runChecks({ files: [{ path, kind, size: source.length }], read: () => source, checks: single })
    return { findings, ran: single.length, needProject: fits.filter(({ project, rule }) => project || rule.requires.length > 0).length }
  }
}

return Object.assign(e, { STACKS, snippetAudit }) })();
m[5] = (() => { const e = {};
const attr = (el, name) => el.attrs.get(name)

const mayHave = (el, name) => el.spread || el.attrs.has(name)

function staticValue(el, name) {
  const a = el.attrs.get(name)
  if (!a || a.dynamic) return null
  return a.value
}

function literal(a) {
  if (!a) return null
  if (!a.dynamic) return a.value
  const m = /^(?:"([^"]*)"|'([^']*)'|`([^`$]*)`|(-?\d+(?:\.\d+)?))$/.exec(a.value.trim())
  return m ? (m[1] ?? m[2] ?? m[3] ?? m[4]) : null
}

function classTokens(el) {
  const a = el.attrs.get('class')
  if (!a) return []
  const v = a.dynamic ? (literal(a) ?? a.value.replace(/[`'"{}()[\]$:?,]/g, ' ')) : a.value
  return v.split(/\s+/).filter(Boolean)
}

function withoutComments(text, { css = false } = {}) {
  const kinds = [['<!--', '-->'], ...(css ? [['/*', '*/']] : [])].map(([open, close]) => ({ open, close, at: text.indexOf(open) }))
  let out = ''
  let from = 0
  for (;;) {
    for (const k of kinds) if (k.at !== -1 && k.at < from) k.at = text.indexOf(k.open, from)
    const next = kinds.filter((k) => k.at !== -1).sort((a, b) => a.at - b.at)[0]
    if (!next) return out + text.slice(from)
    const end = text.indexOf(next.close, next.at + next.open.length)
    if (end === -1) next.at = -1
    else {
      out += text.slice(from, next.at) + text.slice(next.at, end + next.close.length).replace(/[^\n]/g, ' ')
      from = end + next.close.length
    }
  }
}

function inner(ctx, el) {
  if (el.contentStart === undefined || !el.end) return null
  const close = ctx.text.lastIndexOf('</', el.end - 1)
  return close < el.contentStart ? null : ctx.text.slice(el.contentStart, close)
}

const EXPRESSION = { html: /\{\{|\{%|<\?|<%/, vue: /\{\{/, angular: /\{\{|@\w+\s*[({]/ }
const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }

const codePoint = (n) => (n <= 0x10ffff ? String.fromCodePoint(n) : '\uFFFD')

function staticText(ctx, el) {
  const source = inner(ctx, el)
  if (source === null || (EXPRESSION[ctx.kind] || /\{/).test(source)) return null
  return withoutComments(source)
    .replace(/<\/?[A-Za-z][^>]*>/g, ' ')
    .replace(/&(#\d+|\w+);/g, (all, name) => (name[0] === '#' ? codePoint(Number(name.slice(1))) : (ENTITIES[name] ?? all)))
    .replace(/\s+/g, ' ')
    .trim()
}

const childrenOf = (ctx, el) => ctx.elements().filter((e) => e.parent === el)

function insideOf(el, outer) {
  for (let p = el.parent; p; p = p.parent) if (p === outer) return true
  return false
}

function majorOf(ctx, name) {
  const own = (ctx.profile?.projects || [])
    .filter((p) => name in (p.frameworks || {}) && (p.path === '.' || ctx.file.startsWith(`${p.path}/`)))
    .sort((a, b) => b.path.length - a.path.length)[0]
  const m = /^\d+/.exec(own?.frameworks[name] || '')
  return m ? Number(m[0]) : null
}

const isDocument = (ctx) => ctx.doctype || ctx.elements('html').length > 0

function projectPath(value) {
  if (!value || /^\/|^[A-Za-z]:|[\\\0]/.test(value)) return null
  const parts = []
  for (const part of value.split('/')) {
    if (!part || part === '.') continue
    if (part !== '..') parts.push(part)
    else if (parts.pop() === undefined) return null
  }
  return parts.join('/') || null
}

return Object.assign(e, { attr, mayHave, staticValue, literal, classTokens, withoutComments, inner, staticText, childrenOf, insideOf, majorOf, isDocument, projectPath }) })();
m[6] = (() => { const e = {};
const { literal } = m[5];
const NATIVE = new Set(['button', 'select', 'textarea', 'summary', 'iframe'])

function focusable(el) {
  if (el.component || el.spread) return false
  const tabindex = literal(el.attrs.get('tabindex'))
  if (tabindex !== null) return Number(tabindex) >= 0
  if (el.attrs.has('tabindex')) return false
  if (el.attrs.has('disabled')) return false
  if (el.name === 'a') return el.attrs.has('href')
  if (el.name === 'input') return (literal(el.attrs.get('type')) || '').toLowerCase() !== 'hidden'
  return NATIVE.has(el.name) || el.attrs.get('contenteditable')?.value === 'true'
}

const hidden = (el) => !el.component && !el.attrs.has('inert') && literal(el.attrs.get('aria-hidden')) === 'true'

e.default = {
  check(ctx) {
    const all = ctx.elements()
    const reported = new Set()
    for (const el of all) {
      if (!focusable(el)) continue
      if (hidden(el)) {
        reported.add(el)
        ctx.report(el, `<${el.name} aria-hidden="true"> can still take focus; remove aria-hidden or make it inert.`)
        continue
      }
      for (let p = el.parent; p; p = p.parent) {
        if (p.attrs.has('inert') || p.spread) break
        if (hidden(p)) {
          if (!reported.has(p)) ctx.report(p, `<${p.name} aria-hidden="true"> contains a focusable <${el.name}>; use inert, or take the control out.`)
          reported.add(p)
          break
        }
      }
    }
  }
}

return Object.assign(e, {  }) })();
m[7] = (() => { const e = {};
const GENERIC = new Set(['div', 'span', 'p', 'b', 'i', 'em', 'strong', 'small', 'code', 'sub', 'sup', 'del', 'ins'])

e.default = {
  check(ctx) {
    for (const el of ctx.elements([...GENERIC])) {
      if (el.spread || el.attrs.has('role')) continue
      const a = ['aria-label', 'aria-labelledby'].find((n) => el.attrs.has(n))
      if (a) ctx.report(el, `${a} on <${el.name}> is not announced reliably; put it on a control or landmark, or add a fitting role.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[8] = (() => { const e = {};
const { isDocument } = m[5];
const REFS = ['aria-labelledby', 'aria-describedby', 'aria-errormessage', 'aria-details']

e.default = {
  check(ctx) {
    if (!isDocument(ctx)) return
    const all = ctx.elements()
    const ids = new Map()
    for (const el of all) {
      const id = el.attrs.get('id')
      if (!id) continue
      if (id.dynamic || /[{}$<%]/.test(id.value)) return
      ids.set(id.value, (ids.get(id.value) || 0) + 1)
    }
    for (const el of all) {
      for (const name of REFS) {
        const a = el.attrs.get(name)
        if (!a || a.dynamic || /[{}$<%]/.test(a.value)) continue
        for (const ref of a.value.trim().split(/\s+/).filter(Boolean)) {
          const n = ids.get(ref) || 0
          if (n === 0) ctx.report(el, `${name}="${ref}" points to no element; the id is missing or misspelled.`)
          else if (n > 1) ctx.report(el, `${name}="${ref}" matches ${n} elements; ids must be unique.`)
        }
      }
    }
  }
}

return Object.assign(e, {  }) })();
m[9] = (() => { const e = {};
const ROLES = new Set(
  `alert alertdialog application article banner blockquote button caption cell checkbox code
columnheader combobox comment complementary contentinfo definition deletion dialog directory document emphasis feed
figure form generic grid gridcell group heading img image insertion link list listbox listitem log main mark marquee
math menu menubar menuitem menuitemcheckbox menuitemradio meter navigation none note option paragraph presentation
progressbar radio radiogroup region row rowgroup rowheader scrollbar search searchbox sectionfooter sectionheader
separator slider spinbutton status strong subscript suggestion superscript switch tab table tablist tabpanel term
textbox time timer toolbar tooltip tree treegrid treeitem`.split(/\s+/)
)

const ATTRS = new Set(
  `activedescendant actions atomic autocomplete braillelabel brailleroledescription busy checked
colcount colindex colindextext colspan controls current describedby description details disabled dropeffect
errormessage expanded flowto grabbed haspopup hidden invalid keyshortcuts label labelledby level live modal multiline
multiselectable orientation owns placeholder posinset pressed readonly relevant required roledescription rowcount
rowindex rowindextext rowspan selected setsize sort valuemax valuemin valuenow valuetext`
    .split(/\s+/)
    .map((a) => `aria-${a}`)
)

const validRole = (r) => ROLES.has(r) || /^(doc|graphics)-[a-z]+$/.test(r)

e.default = {
  check(ctx) {
    for (const el of ctx.elements()) {
      if (el.component || el.name.includes(':')) continue
      const role = el.attrs.get('role')
      if (role && !role.dynamic) {
        const tokens = role.value.trim().toLowerCase().split(/\s+/).filter(Boolean)
        if (tokens.length && !tokens.some(validRole)) ctx.report(el, `role="${role.value.trim()}" is not a WAI-ARIA role; use a valid role or none.`)
      }
      for (const name of el.attrs.keys())
        if (name.startsWith('aria-') && !ATTRS.has(name))
          ctx.report(el, `${name} is not an ARIA attribute${name === 'aria-labeledby' ? '; the name is aria-labelledby' : ''}.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[10] = (() => { const e = {};
const JSX_NAMES = {
  autocomplete: 'autoComplete',
  crossorigin: 'crossOrigin',
  tabindex: 'tabIndex',
  inputmode: 'inputMode',
  fetchpriority: 'fetchPriority'
}

const attrName = (ctx, el, name) => (el.dialect === 'jsx' && !ctx.profile?.projects?.some((p) => p.frameworks?.solid) ? JSX_NAMES[name] || name : name)

const ENTITIES = { '&': '&amp;', '"': '&quot;', '<': '&lt;', '>': '&gt;', '{': '&#123;', '}': '&#125;' }

const attribute = (name, value) => (value === true ? name : `${name}="${String(value).replace(/[&"<>{}]/g, (c) => ENTITIES[c])}"`)

function insertAttr(el, values) {
  const at = el.index + 1 + el.rawName.length
  const text = Object.entries(values).map(([name, value]) => ` ${attribute(name, value)}`)
  return { start: at, end: at, text: text.join('') }
}

const replaceAttr = (a, name, value) => ({ start: a.start, end: a.end, text: attribute(name, value) })

function removeAttr(ctx, a) {
  let start = a.start
  while (/\s/.test(ctx.text[start - 1] || '')) start--
  return { start, end: a.end, text: '' }
}

function applyEdits(text, groups) {
  const done = []
  const skipped = []
  const taken = []
  for (const group of groups) {
    const fresh = group.edits.filter((e) => !taken.some((t) => t.start === e.start && t.end === e.end && t.text === e.text))
    const clash = fresh.some((e) => taken.some((t) => e.start < t.end && t.start < e.end) || !(e.start >= 0 && e.end >= e.start && e.end <= text.length))
    if (clash) skipped.push(group)
    else {
      for (const e of fresh) taken.push(e)
      done.push(group)
    }
  }
  taken.sort((a, b) => a.start - b.start || a.end - b.end)
  let out = ''
  let at = 0
  for (const e of taken) {
    out += text.slice(at, e.start) + e.text
    at = e.end
  }
  return { text: out + text.slice(at), done, skipped, edits: taken }
}

function diffOf(text, edits, context = 2) {
  const starts = [0]
  for (let i = 0; i < text.length; i++) if (text[i] === '\n') starts.push(i + 1)
  const lineOf = (index) => starts.findLastIndex((s) => s <= index)
  const endOf = (line) => (line + 1 < starts.length ? starts[line + 1] - 1 : text.length)
  const changes = []
  for (const e of edits) {
    const [from, to] = [lineOf(e.start), lineOf(e.end)]
    const last = changes.at(-1)
    if (last && from <= last.to) {
      last.to = Math.max(last.to, to)
      last.edits.push(e)
    } else changes.push({ from, to, edits: [e] })
  }
  const lines = text.split('\n')
  const out = []
  let shift = 0
  for (let i = 0; i < changes.length; i++) {
    const group = [changes[i]]
    while (changes[i + 1] && changes[i + 1].from - group.at(-1).to <= context * 2) group.push(changes[++i])
    const first = Math.max(0, group[0].from - context)
    const last = Math.min(lines.length - 1, group.at(-1).to + context)
    const body = []
    let [at, less, more] = [first, 0, 0]
    for (const c of group) {
      for (; at < c.from; at++) body.push(` ${lines[at]}`)
      let next = ''
      let index = starts[c.from]
      for (const e of c.edits) {
        next += text.slice(index, e.start) + e.text
        index = e.end
      }
      next += text.slice(index, Math.max(index, endOf(c.to)))
      const old = lines.slice(c.from, c.to + 1)
      const fresh = next.split('\n')
      for (const l of old) body.push(`-${l}`)
      for (const l of fresh) body.push(`+${l}`)
      less += old.length
      more += fresh.length
      at = c.to + 1
    }
    for (; at <= last; at++) body.push(` ${lines[at]}`)
    const kept = body.filter((l) => l[0] === ' ').length
    out.push(`@@ -${first + 1},${kept + less} +${first + 1 + shift},${kept + more} @@`, ...body)
    shift += more - less
  }
  return out
}

return Object.assign(e, { attrName, attribute, insertAttr, replaceAttr, removeAttr, applyEdits, diffOf }) })();
m[11] = (() => { const e = {};
const { attrName, replaceAttr } = m[10];
const { literal } = m[5];
const FIELDS = new Set(
  (
    'name honorific-prefix given-name additional-name family-name honorific-suffix nickname username new-password ' +
    'current-password one-time-code organization-title organization street-address address-line1 address-line2 ' +
    'address-line3 address-level4 address-level3 address-level2 address-level1 country country-name postal-code ' +
    'cc-name cc-given-name cc-additional-name cc-family-name cc-number cc-exp cc-exp-month cc-exp-year cc-csc cc-type ' +
    'transaction-currency transaction-amount language bday bday-day bday-month bday-year sex url photo'
  ).split(' ')
)
const CONTACT_FIELDS = new Set(
  'tel tel-country-code tel-national tel-area-code tel-local tel-local-prefix tel-local-suffix tel-extension email impp'.split(' ')
)
const CONTACT_TYPES = new Set(['home', 'work', 'mobile', 'fax', 'pager'])

/** True when value is a valid autocomplete attribute value. */
function validAutocomplete(value) {
  const t = value.trim().toLowerCase().split(/\s+/).filter(Boolean)
  if (t.length === 0) return true
  if (t.length === 1 && (t[0] === 'on' || t[0] === 'off')) return true
  let i = 0
  if (t[i]?.startsWith('section-') && t[i].length > 8) i++
  if (t[i] === 'shipping' || t[i] === 'billing') i++
  let contact = false
  if (CONTACT_TYPES.has(t[i])) {
    contact = true
    i++
  }
  const field = t[i]
  if (!field) return false
  if (contact ? !CONTACT_FIELDS.has(field) : !FIELDS.has(field) && !CONTACT_FIELDS.has(field)) return false
  i++
  if (t[i] === 'webauthn') i++
  return i === t.length
}

const MEANT = {
  firstname: 'given-name',
  'first-name': 'given-name',
  lastname: 'family-name',
  'last-name': 'family-name',
  surname: 'family-name',
  fullname: 'name',
  'full-name': 'name',
  mail: 'email',
  'e-mail': 'email',
  phone: 'tel',
  telephone: 'tel',
  'phone-number': 'tel',
  address: 'street-address',
  street: 'street-address',
  city: 'address-level2',
  state: 'address-level1',
  zip: 'postal-code',
  zipcode: 'postal-code',
  'zip-code': 'postal-code',
  postcode: 'postal-code',
  company: 'organization',
  birthday: 'bday',
  otp: 'one-time-code',
  newpassword: 'new-password',
  currentpassword: 'current-password',
  false: 'off',
  none: 'off',
  nope: 'off',
  true: 'on'
}

function fixOf(ctx, el, a, v) {
  const meant = MEANT[v.trim().toLowerCase()]
  const fits = el.name === 'form' ? meant === 'on' || meant === 'off' : meant
  return fits ? { edits: [replaceAttr(a, attrName(ctx, el, 'autocomplete'), meant)] } : undefined
}

e.default = {
  fix: 'edit',
  check(ctx) {
    for (const el of ctx.elements(['input', 'select', 'textarea', 'form'])) {
      const a = el.attrs.get('autocomplete')
      const v = literal(a)
      if (v === null) continue
      if (el.name === 'form' ? !['on', 'off'].includes(v.trim().toLowerCase()) : !validAutocomplete(v))
        ctx.report(a.line, `autocomplete="${v}" is not a value from the HTML standard.`, fixOf(ctx, el, a, v))
    }
  }
}

return Object.assign(e, { FIELDS, CONTACT_FIELDS, validAutocomplete }) })();
m[12] = (() => { const e = {};
const { literal } = m[5];
function inside(el, parent) {
  for (let p = el.parent; p; p = p.parent) if (p === parent) return true
  return false
}

e.default = {
  check(ctx) {
    const all = ctx.elements()
    for (const el of all) {
      if (el.component || el.name === 'input') continue
      if ((literal(el.attrs.get('role')) || '').trim().toLowerCase() !== 'combobox') continue
      const input = all.find((d) => d.name === 'input' && !d.component && inside(d, el))
      if (input) ctx.report(el, `role="combobox" is on a wrapping <${el.name}>; move it, with aria-expanded and aria-controls, to the <input>.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[13] = (() => { const e = {};
const NAMED =
  'aliceblue:f0f8ff antiquewhite:faebd7 aqua:00ffff aquamarine:7fffd4 azure:f0ffff beige:f5f5dc bisque:ffe4c4 black:000000 blanchedalmond:ffebcd blue:0000ff blueviolet:8a2be2 brown:a52a2a burlywood:deb887 cadetblue:5f9ea0 chartreuse:7fff00 chocolate:d2691e coral:ff7f50 cornflowerblue:6495ed cornsilk:fff8dc crimson:dc143c cyan:00ffff darkblue:00008b darkcyan:008b8b darkgoldenrod:b8860b darkgray:a9a9a9 darkgreen:006400 darkgrey:a9a9a9 darkkhaki:bdb76b darkmagenta:8b008b darkolivegreen:556b2f darkorange:ff8c00 darkorchid:9932cc darkred:8b0000 darksalmon:e9967a darkseagreen:8fbc8f darkslateblue:483d8b darkslategray:2f4f4f darkslategrey:2f4f4f darkturquoise:00ced1 darkviolet:9400d3 deeppink:ff1493 deepskyblue:00bfff dimgray:696969 dimgrey:696969 dodgerblue:1e90ff firebrick:b22222 floralwhite:fffaf0 forestgreen:228b22 fuchsia:ff00ff gainsboro:dcdcdc ghostwhite:f8f8ff gold:ffd700 goldenrod:daa520 gray:808080 green:008000 greenyellow:adff2f grey:808080 honeydew:f0fff0 hotpink:ff69b4 indianred:cd5c5c indigo:4b0082 ivory:fffff0 khaki:f0e68c lavender:e6e6fa lavenderblush:fff0f5 lawngreen:7cfc00 lemonchiffon:fffacd lightblue:add8e6 lightcoral:f08080 lightcyan:e0ffff lightgoldenrodyellow:fafad2 lightgray:d3d3d3 lightgreen:90ee90 lightgrey:d3d3d3 lightpink:ffb6c1 lightsalmon:ffa07a lightseagreen:20b2aa lightskyblue:87cefa lightslategray:778899 lightslategrey:778899 lightsteelblue:b0c4de lightyellow:ffffe0 lime:00ff00 limegreen:32cd32 linen:faf0e6 magenta:ff00ff maroon:800000 mediumaquamarine:66cdaa mediumblue:0000cd mediumorchid:ba55d3 mediumpurple:9370db mediumseagreen:3cb371 mediumslateblue:7b68ee mediumspringgreen:00fa9a mediumturquoise:48d1cc mediumvioletred:c71585 midnightblue:191970 mintcream:f5fffa mistyrose:ffe4e1 moccasin:ffe4b5 navajowhite:ffdead navy:000080 oldlace:fdf5e6 olive:808000 olivedrab:6b8e23 orange:ffa500 orangered:ff4500 orchid:da70d6 palegoldenrod:eee8aa palegreen:98fb98 paleturquoise:afeeee palevioletred:db7093 papayawhip:ffefd5 peachpuff:ffdab9 peru:cd853f pink:ffc0cb plum:dda0dd powderblue:b0e0e6 purple:800080 rebeccapurple:663399 red:ff0000 rosybrown:bc8f8f royalblue:4169e1 saddlebrown:8b4513 salmon:fa8072 sandybrown:f4a460 seagreen:2e8b57 seashell:fff5ee sienna:a0522d silver:c0c0c0 skyblue:87ceeb slateblue:6a5acd slategray:708090 slategrey:708090 snow:fffafa springgreen:00ff7f steelblue:4682b4 tan:d2b48c teal:008080 thistle:d8bfd8 tomato:ff6347 turquoise:40e0d0 violet:ee82ee wheat:f5deb3 white:ffffff whitesmoke:f5f5f5 yellow:ffff00 yellowgreen:9acd32'
const NAMES = new Map(NAMED.split(' ').map((pair) => pair.split(':')))

const clamp = (n) => Math.min(1, Math.max(0, n))
const linear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
const encoded = (c) => (c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055)

function fromHex(hex) {
  const h = hex.length < 6 ? [...hex].map((c) => c + c).join('') : hex
  const at = (i) => Number.parseInt(h.slice(i, i + 2), 16) / 255
  return { r: at(0), g: at(2), b: at(4), a: h.length === 8 ? at(6) : 1 }
}

function fromHue(h, w, black, a) {
  const channel = (n) => {
    const k = (n + h / 60) % 6
    return 1 - Math.max(0, Math.min(k, 4 - k, 1))
  }
  const scale = 1 - w - black
  return { r: channel(5) * scale + w, g: channel(3) * scale + w, b: channel(1) * scale + w, a }
}

function fromOklab(l, x, y, a = 1) {
  const L = (l + 0.3963377774 * x + 0.2158037573 * y) ** 3
  const M = (l - 0.1055613458 * x - 0.0638541728 * y) ** 3
  const S = (l - 0.0894841775 * x - 1.291485548 * y) ** 3
  const r = 4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S
  const g = -1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S
  const b = -0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S
  return { r: clamp(encoded(clamp(r))), g: clamp(encoded(clamp(g))), b: clamp(encoded(clamp(b))), a }
}

const number = (token, percentOf = 1) => {
  const m = /^([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)(%|deg|turn|rad|grad)?$/i.exec(token || '')
  if (!m) return token === 'none' ? 0 : Number.NaN
  const n = Number(m[1])
  if (m[2] === '%') return (n / 100) * percentOf
  if (m[2] === 'turn') return n * 360
  if (m[2] === 'rad') return (n * 180) / Math.PI
  return m[2] === 'grad' ? n * 0.9 : n
}

function fromOklch(l, c, h, a = 1) {
  const angle = (h * Math.PI) / 180
  return fromOklab(l, c * Math.cos(angle), c * Math.sin(angle), a)
}

function parseColour(text) {
  const s = String(text).trim().toLowerCase()
  if (NAMES.has(s)) return fromHex(NAMES.get(s))
  if (/^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.test(s)) return fromHex(s.slice(1))
  const m = /^(rgba?|hsla?|hwb|oklab|oklch)\(([^()]*)\)$/.exec(s)
  if (!m) return null
  const [x, y, z, alpha = '1', ...rest] = m[2].split(/[\s,/]+/).filter(Boolean)
  const a = clamp(number(alpha))
  const colour = {
    rgb: () => ({ r: clamp(number(x, 255) / 255), g: clamp(number(y, 255) / 255), b: clamp(number(z, 255) / 255), a }),
    hsl: () => {
      const sat = clamp(/%$/.test(y) ? number(y) : number(y) / 100)
      const light = clamp(/%$/.test(z) ? number(z) : number(z) / 100)
      const v = light + sat * Math.min(light, 1 - light)
      return fromHue(((number(x) % 360) + 360) % 360, 2 * light - v, 1 - v, a)
    },
    hwb: () => {
      const [w, k] = [clamp(number(y)), clamp(number(z))]
      const sum = Math.max(1, w + k)
      return fromHue(((number(x) % 360) + 360) % 360, w / sum, k / sum, a)
    },
    oklab: () => fromOklab(clamp(number(x)), number(y, 0.4), number(z, 0.4), a),
    oklch: () => fromOklch(clamp(number(x)), number(y, 0.4), number(z), a)
  }[m[1].replace(/^(rgb|hsl)a$/, '$1')]()
  return rest.length || [colour.r, colour.g, colour.b, a].some(Number.isNaN) ? null : colour
}

const toHex = ({ r, g, b }) =>
  `#${[r, g, b]
    .map((c) =>
      Math.round(clamp(c) * 255)
        .toString(16)
        .padStart(2, '0')
    )
    .join('')}`

const over = (top, base) => ({
  r: top.r * top.a + base.r * (1 - top.a),
  g: top.g * top.a + base.g * (1 - top.a),
  b: top.b * top.a + base.b * (1 - top.a),
  a: 1
})

const luminance = ({ r, g, b }) => 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b)

function contrast(text, background) {
  const [a, b] = [luminance(over(text, background)), luminance(background)]
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
}

function toOklch({ r, g, b }) {
  const [R, G, B] = [linear(r), linear(g), linear(b)]
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B)
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B)
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B)
  const x = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s
  const y = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
  return { l: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, c: Math.hypot(x, y), h: ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360 }
}

function nearestPassing(text, background, ratio, reach = 1) {
  const { l, c, h } = toOklch(over(text, background))
  for (let step = 0; step <= 200 * reach; step++)
    for (const way of [-1, 1]) {
      const light = l + (way * step) / 200
      if (light < 0 || light > 1) continue
      const candidate = parseColour(toHex(fromOklch(light, c, h)))
      if (contrast(candidate, background) >= ratio) return toHex(candidate)
    }
  return null
}

return Object.assign(e, { fromOklch, parseColour, toHex, over, contrast, toOklch, nearestPassing }) })();
m[14] = (() => { const e = {};
const { contrast, nearestPassing, parseColour } = m[13];
const { fullSelector } = m[0];
const INACTIVE = /:disabled|\[(?:aria-)?disabled|::selection|\.(?:is-)?disabled\b/

function px(value) {
  const m = /^(\d*\.?\d+)(px|rem|pt)$/.exec(value || '')
  return m ? Number(m[1]) * { px: 1, rem: 16, pt: 4 / 3 }[m[2]] : null
}

function pairProblem(decls, resolve) {
  const last = (...props) => decls.filter((d) => props.includes(d.prop)).at(-1)
  const text = last('color')
  const back = last('background', 'background-color')
  if (!text || !back || decls.some((d) => d.prop === 'background-image' || d.prop === 'background-clip')) return null
  const [fg, bg] = [resolve(text.value), resolve(back.value)]
  if (!fg || !bg || bg.a < 1 || fg.a === 0) return null
  const size = px(last('font-size')?.value)
  const bold = /^(?:bold|[7-9]00)$/.test(last('font-weight')?.value || '')
  const needed = size !== null && (size >= 24 || (bold && size >= 18.66)) ? 3 : 4.5
  const ratio = contrast(fg, bg)
  if (ratio >= needed) return null
  const [text2, back2] = [nearestPassing(fg, bg, needed), nearestPassing(bg, fg, needed, 0.35)]
  const fixes = [text2 && `${text2} as text`, back2 && fg.a === 1 && `${back2} as background`].filter(Boolean)
  const shown = Math.floor(ratio * 100) / 100
  return {
    line: text.line,
    message: `${text.value} on ${back.value} is ${shown}:1, below ${needed}:1${fixes.length ? `; the nearest that passes is ${fixes.join(' or ')}` : ''}.`
  }
}

e.default = {
  check(ctx) {
    const defined = new Map()
    for (const b of ctx.css()) for (const d of b.decls) if (d.prop.startsWith('--')) defined.set(d.prop, defined.has(d.prop) ? null : d.value)
    const resolve = (value, depth = 0) => {
      const m = /^var\(\s*(--[\w-]+)\s*\)$/.exec(value.trim())
      if (!m) return parseColour(value)
      const known = defined.get(m[1])
      return known && depth < 5 ? resolve(known, depth + 1) : null
    }
    for (const b of ctx.css()) {
      if (INACTIVE.test(fullSelector(b))) continue
      const problem = pairProblem(b.decls, resolve)
      if (problem) ctx.report(problem.line, problem.message)
    }
    for (const el of ctx.elements()) {
      const style = el.attrs.get('style')
      if (!style || style.dynamic || el.attrs.has('disabled')) continue
      const decls = style.value.split(';').flatMap((part) => {
        const m = /^\s*([\w-]+)\s*:\s*(.+?)\s*$/.exec(part)
        return m ? [{ prop: m[1].toLowerCase(), value: m[2].replace(/\s*!important$/, ''), line: style.line }] : []
      })
      const problem = pairProblem(decls, resolve)
      if (problem) ctx.report(problem.line, problem.message)
    }
  }
}

return Object.assign(e, {  }) })();
m[15] = (() => { const e = {};
const NAMED = ['aria-label', 'aria-labelledby', 'title']
const CONTENT = ['v-text', 'v-html', 'innertext', 'innerhtml', 'textcontent', 'set:text', 'set:html', 'dangerouslysetinnerhtml', 'children']
const ICON = /icon|svg|glyph|logo/i

/* Index of the ">" that ends the start tag at `start`, skipping quoted values and {…} expressions. */
function openEnd(s, start) {
  let q = null
  let depth = 0
  for (let i = start + 1; i < s.length; i++) {
    const c = s[i]
    if (q) {
      if (c === '\\') i++
      else if (c === q) q = null
    } else if (c === '"' || c === "'" || c === '`') q = c
    else if (c === '{') depth++
    else if (c === '}') depth--
    else if (c === '>' && depth <= 0) return i
  }
  return -1
}

/* Text of a fragment with tags and comments removed; null when it holds an expression. */
function plainText(s, kind) {
  const exprOpen = kind === 'html' || kind === 'vue' || kind === 'angular' ? '{{' : '{'
  let out = ''
  let i = 0
  while (i < s.length) {
    if (s.startsWith('<!--', i)) {
      const e = s.indexOf('-->', i)
      i = e === -1 ? s.length : e + 3
    } else if (s[i] === '<' && /[A-Za-z/]/.test(s[i + 1] || '')) {
      const e = openEnd(s, i)
      i = e === -1 ? s.length : e + 1
    } else if (s.startsWith(exprOpen, i)) return null
    else out += s[i++]
  }
  return out
}

function isInside(el, parent) {
  for (let p = el.parent; p; p = p.parent) if (p === parent) return true
  return false
}

e.default = {
  check(ctx) {
    const all = ctx.elements()
    for (const el of all) {
      if (el.component || (el.name !== 'button' && el.name !== 'a')) continue
      if (el.name === 'a' && !el.attrs.has('href')) continue
      if (el.spread || [...NAMED, ...CONTENT].some((a) => el.attrs.has(a)) || el.end === undefined) continue
      const s = ctx.text
      const start = openEnd(s, el.index)
      const close = s.lastIndexOf('<', el.end - 1)
      if (start === -1 || close <= start) continue
      const text = plainText(s.slice(start + 1, close), ctx.kind)
      if (text === null || text.replace(/\s+/g, '') !== '') continue
      let named = false
      let unknown = false
      for (const d of all) {
        if (!isInside(d, el)) continue
        if (d.component) {
          if (!ICON.test(d.rawName)) unknown = true
        } else if (['slot', 'ng-content', 'template'].includes(d.name) || d.name.includes('-') || d.spread) unknown = true
        else if (d.attrs.has('aria-label') || d.attrs.has('aria-labelledby')) named = true
        else if (d.name === 'img' && d.attrs.has('alt') && (d.attrs.get('alt').dynamic || d.attrs.get('alt').value.trim())) named = true
        else if (d.name === 'title' && d.parent?.name === 'svg') named = true
      }
      if (named || unknown) continue
      ctx.report(el, `<${el.name}> has no accessible name; add visible text, visually hidden text or aria-label.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[16] = (() => { const e = {};
const { literal } = m[5];
e.default = {
  check(ctx) {
    for (const el of ctx.elements()) {
      if (el.component || el.spread) continue
      const role = el.attrs.get('role')
      const r = role ? literal(role) : null
      if (role && r === null) continue
      const isDialog = r ? /^(dialog|alertdialog)$/i.test(r.trim()) : el.name === 'dialog'
      if (!isDialog || el.attrs.has('aria-labelledby') || el.attrs.has('aria-label')) continue
      ctx.report(el, `<${el.name}${r ? ` role="${r.trim()}"` : ''}> has no name; point aria-labelledby at its heading.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[17] = (() => { const e = {};
const { literal } = m[5];
e.default = {
  check(ctx) {
    for (const el of ctx.elements()) {
      if (el.component || el.spread || el.name === 'dialog') continue
      const r = literal(el.attrs.get('role'))
      if (r && /^(dialog|alertdialog)$/i.test(r.trim()))
        ctx.report(el, `<${el.name} role="${r.trim()}">: use <dialog> with showModal(), which traps focus, closes on Escape and makes the page inert.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[18] = (() => { const e = {};
const { fullSelector } = m[0];
e.default = {
  check(ctx) {
    const blocks = ctx.css()
    if (blocks.some((b) => /forced-colors/.test(b.prelude))) return
    for (const b of blocks) {
      if (!/:focus(?:-visible|-within)?\b/.test(fullSelector(b))) continue
      const value = (prop) => b.decls.find((d) => d.prop === prop)?.value
      const outline = b.decls.find((d) => (d.prop === 'outline' && /^(?:none|0(?:px)?)$/.test(d.value)) || (d.prop === 'outline-style' && d.value === 'none'))
      const shadow = value('box-shadow')
      if (!outline || !shadow || shadow === 'none' || b.decls.some((d) => /^(?:border|background|text-decoration)/.test(d.prop))) continue
      ctx.report(outline, 'The focus ring is only a box-shadow, which forced-colours mode removes; use outline: 2px solid transparent instead of none.')
    }
  }
}

return Object.assign(e, {  }) })();
m[19] = (() => { const e = {};
const { fullSelector } = m[0];
const { classTokens } = m[5];
const REMOVES = (d) =>
  (d.prop === 'outline' && /^(none|0(px)?)$/i.test(d.value)) ||
  (d.prop === 'outline-style' && /^none$/i.test(d.value)) ||
  (d.prop === 'outline-width' && /^0(px)?$/i.test(d.value))
const REPLACES = new Set(['box-shadow', 'border', 'border-color', 'border-bottom', 'background', 'background-color', 'text-decoration', 'outline-color'])
const TW_REPLACE = /^(?:[\w-]+:)*focus(?:-visible|-within)?:(?:ring|outline|border|shadow|underline|bg)(?!-none$|-hidden$)/

e.default = {
  check(ctx) {
    for (const block of ctx.css()) {
      if (block.atRule) continue
      const removing = block.decls.find(REMOVES)
      if (!removing) continue
      const sel = fullSelector(block)
      const parts = sel.split(',').map((s) => s.trim())
      const bad = parts.some((p) => {
        if (p === '*') return true
        if (/:focus(?![-\w])/.test(p) && /:not\(\s*:focus-visible\s*\)/.test(p)) return false
        return /:focus(?:-visible)?(?![-\w])/.test(p.replace(/:not\([^)]*\)/g, ''))
      })
      if (!bad) continue
      if (block.decls.some((d) => REPLACES.has(d.prop) && !/^none$/i.test(d.value))) continue
      ctx.report(removing.line, `"${sel}" removes the focus outline with no visible replacement.`)
    }
    if (ctx.kind === 'css' || ctx.kind === 'scss' || ctx.kind === 'less') return
    for (const el of ctx.elements()) {
      const cls = classTokens(el)
      if (!cls.some((c) => /(^|:)outline-none$/.test(c))) continue
      if (cls.some((c) => TW_REPLACE.test(c))) continue
      ctx.report(el, 'outline-none removes the focus indicator; add a focus-visible:ring-* or focus-visible:outline-* class.')
    }
  }
}

return Object.assign(e, {  }) })();
m[20] = (() => { const e = {};
const ROOT = /^(html|:root)$/i

e.default = {
  check(ctx) {
    for (const block of ctx.css()) {
      if (!block.prelude?.split(',').some((p) => ROOT.test(p.trim()))) continue
      for (const d of block.decls) {
        const px = d.prop === 'font-size' ? /^\d+(\.\d+)?px$/i.test(d.value) : d.prop === 'font' && /(^|\s)\d+(\.\d+)?px(\/|\s)/i.test(d.value)
        if (px) ctx.report(d.line, `${block.prelude.trim()} { ${d.prop}: ${d.value} } ignores the reader's default text size; use 100% and rem.`)
      }
    }
  }
}

return Object.assign(e, {  }) })();
m[21] = (() => { const e = {};
const LEVEL = /^h([1-6])$/

const topOf = (el) => {
  let top = el
  while (top.parent) top = top.parent
  return top
}

e.default = {
  check(ctx) {
    let last = null
    for (const el of ctx.elements()) {
      if (el.component || el.name === 'slot' || el.name.includes('-')) {
        last = null
        continue
      }
      const level = Number(LEVEL.exec(el.name)?.[1])
      if (!level) continue
      if (last && level > last.level + 1 && (ctx.kind === 'html' || topOf(last.el) === topOf(el)))
        ctx.report(el, `<h${level}> follows <h${last.level}> (line ${last.el.line}); use <h${last.level + 1}> and set the size with CSS.`)
      last = { el, level }
    }
  }
}

return Object.assign(e, {  }) })();
m[22] = (() => { const e = {};
const { insertAttr, replaceAttr } = m[10];
const { attr, mayHave, staticValue } = m[5];
function declared(ctx) {
  for (const el of ctx.elements('meta')) {
    const key = (staticValue(el, 'property') || staticValue(el, 'http-equiv') || '').toLowerCase()
    const value = (staticValue(el, 'content') || '').trim().replace('_', '-')
    if ((key === 'og:locale' || key === 'content-language') && /^[a-z]{2,3}(-[A-Za-z]{2})?$/.test(value)) return value.split('-')[0]
  }
  return null
}

function fixOf(ctx, el) {
  const lang = declared(ctx)
  const at = el.attrs.get('lang')
  const edit = (tag) => (at ? replaceAttr(at, 'lang', tag) : insertAttr(el, { lang: tag }))
  return lang ? { edits: [edit(lang)] } : { suggest: 'lang="…" with the language of the text, or run with --lang <tag>', withLang: (tag) => [edit(tag)] }
}

e.default = {
  fix: 'edit',
  check(ctx) {
    for (const el of ctx.elements('html')) {
      const lang = attr(el, 'lang')
      if (!mayHave(el, 'lang')) ctx.report(el, '<html> has no lang attribute.', fixOf(ctx, el))
      else if (lang && !lang.dynamic && lang.value.trim() === '') ctx.report(el, '<html lang=""> is empty.', fixOf(ctx, el))
    }
  }
}

return Object.assign(e, {  }) })();
m[23] = (() => { const e = {};
const { literal } = m[5];
e.default = {
  check(ctx) {
    for (const el of ctx.elements('iframe')) {
      if (el.spread || el.ancestors.includes('noscript') || el.attrs.has('hidden')) continue
      if (literal(el.attrs.get('aria-hidden')) === 'true') continue
      if (/display\s*:\s*none/i.test(literal(el.attrs.get('style')) || '')) continue
      if (el.attrs.has('aria-label') || el.attrs.has('aria-labelledby')) continue
      const title = el.attrs.get('title')
      if (title && (title.dynamic || title.value.trim())) continue
      ctx.report(el, '<iframe> has no title; describe its content, for example title="Map of our office".')
    }
  }
}

return Object.assign(e, {  }) })();
m[24] = (() => { const e = {};
const { mayHave } = m[5];
e.default = {
  check(ctx) {
    for (const el of ctx.elements(['img', 'area']))
      if (!mayHave(el, 'alt')) ctx.report(el, `<${el.name}> has no alt attribute; describe it, or use alt="" if it is decorative.`)
  }
}

return Object.assign(e, {  }) })();
m[25] = (() => { const e = {};
const { staticValue } = m[5];
const SKIP_TYPES = new Set(['hidden', 'submit', 'button', 'reset', 'image'])

function fixOf(el) {
  const name = (staticValue(el, 'placeholder') || '').trim()
  if (!name) return undefined
  const id = staticValue(el, 'id') || staticValue(el, 'name') || 'field'
  return {
    suggest: `<label ${el.dialect === 'jsx' ? 'htmlFor' : 'for'}="${id}">${name}</label> before it and id="${id}" on it; the placeholder disappears while typing`
  }
}

e.default = {
  fix: 'suggest',
  check(ctx) {
    const labels = ctx.elements('label')
    const targets = new Set()
    let dynamicFor = false
    for (const l of labels) {
      const f = l.attrs.get('for')
      if (!f) continue
      if (f.dynamic) dynamicFor = true
      else targets.add(f.value)
    }
    for (const el of ctx.elements(['input', 'select', 'textarea'])) {
      if (el.spread) continue
      const type = (staticValue(el, 'type') || '').toLowerCase()
      if (el.name === 'input' && SKIP_TYPES.has(type)) continue
      if (el.attrs.get('type')?.dynamic) continue
      if (['aria-label', 'aria-labelledby', 'title'].some((a) => el.attrs.has(a))) continue
      if (el.ancestors.includes('label')) continue
      const id = el.attrs.get('id')
      if (id && (id.dynamic || targets.has(id.value) || dynamicFor)) continue
      ctx.report(el, `<${el.name}${type ? ` type="${type}"` : ''}> has no label; add <label for>, wrap it in <label> or use aria-label.`, fixOf(el))
    }
  }
}

return Object.assign(e, {  }) })();
m[26] = (() => { const e = {};
e.default = {
  check(ctx) {
    for (const b of ctx.css()) {
      if ([b.prelude, ...b.parents].some((p) => /^@media[^{]*\bprint\b/.test(p)) || b.atRule === 'page') continue
      for (const d of b.decls)
        if (d.prop === 'text-align' && d.value === 'justify') ctx.report(d, 'Justified text leaves uneven gaps between words; use text-align: start.')
    }
  }
}

return Object.assign(e, {  }) })();
m[27] = (() => { const e = {};
const { replaceAttr } = m[10];
const { literal } = m[5];
const TAG =
  /^(?:[a-z]{2,3}(?:-[a-z]{3}){0,3}|x-[a-z0-9]{1,8}(?:-[a-z0-9]{1,8})*)(?:-[a-z]{4})?(?:-(?:[a-z]{2}|\d{3}))?(?:-(?:[a-z0-9]{5,8}|\d[a-z0-9]{3}))*(?:-[0-9a-wyz](?:-[a-z0-9]{2,8})+)*(?:-x(?:-[a-z0-9]{1,8})+)?$/i

e.default = {
  fix: 'edit',
  check(ctx) {
    for (const el of ctx.elements()) {
      if (el.component) continue
      for (const name of ['lang', 'xml:lang']) {
        const v = literal(el.attrs.get(name))
        if (v === null || v.trim() === '' || /[{}$<%]/.test(v)) continue
        if (TAG.test(v.trim())) continue
        const near = v.trim().replaceAll('_', '-')
        ctx.report(
          el,
          `${name}="${v}" is not a valid language tag; use a BCP 47 tag such as "en", "en-GB" or "pl".`,
          TAG.test(near) ? { edits: [replaceAttr(el.attrs.get(name), name, near)] } : undefined
        )
      }
    }
  }
}

return Object.assign(e, {  }) })();
m[28] = (() => { const e = {};
const { staticValue } = m[5];
const ROUTER = ['routerlink', 'ng-href', 'xlink:href', 'to']

e.default = {
  check(ctx) {
    for (const el of ctx.elements('a')) {
      if (el.spread || el.attrs.has('role') || ROUTER.some((a) => el.attrs.has(a))) continue
      const href = el.attrs.get('href')
      if (href?.dynamic) continue
      const click = el.attrs.has('onclick')
      const value = href ? staticValue(el, 'href').trim() : null
      if (value !== null && /^javascript:/i.test(value))
        ctx.report(el, `<a href="${value.slice(0, 30)}"> is a script link; use <button type="button"> for the action.`)
      else if (click && value === null) ctx.report(el, '<a> with a click handler and no href cannot be reached with the keyboard; use <button type="button">.')
      else if (click && value === '#') ctx.report(el, '<a href="#"> used as a button; use <button type="button">, or give the link a real URL.')
    }
  }
}

return Object.assign(e, {  }) })();
m[29] = (() => { const e = {};
const { staticText } = m[5];
const EMPTY_WORDS = new Set(
  'click here|click this|here|this|this link|link|more|more info|more information|read more|learn more|see more|find out more|details|go|start|continue reading|kliknij|kliknij tutaj|tutaj|tu|więcej|czytaj więcej|dowiedz się więcej|zobacz więcej|szczegóły'.split(
    '|'
  )
)

e.default = {
  check(ctx) {
    for (const el of ctx.elements('a')) {
      if (!el.attrs.has('href') || el.spread || ['aria-label', 'aria-labelledby', 'title'].some((a) => el.attrs.has(a))) continue
      const text = staticText(ctx, el)
      if (text && EMPTY_WORDS.has(text.toLowerCase().replace(/[\s.…:!›»→>]+$/u, '')))
        ctx.report(el, `"${text}" does not say where the link goes; name the target.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[30] = (() => { const e = {};
const ITEMS = { ul: ['li'], ol: ['li'], menu: ['li'], dl: ['dt', 'dd', 'div'] }
const ANYWHERE = new Set(['script', 'template', 'slot', 'ng-container', 'ng-content', 'ng-template', 'for', 'show', 'transition-group'])

e.default = {
  check(ctx) {
    for (const el of ctx.elements()) {
      const list = el.parent
      if (el.component || !list || list.component || !Object.hasOwn(ITEMS, list.name) || /[-:]/.test(el.name)) continue
      if (ITEMS[list.name].includes(el.name) || ANYWHERE.has(el.name)) continue
      const role = list.attrs.get('role')
      if (list.spread || (role && role.value !== 'list')) continue
      ctx.report(el, `<${el.name}> is a direct child of <${list.name}>, which may hold only ${ITEMS[list.name].map((n) => `<${n}>`).join(', ')}.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[31] = (() => { const e = {};
const { literal } = m[5];
e.default = {
  check(ctx) {
    for (const el of ctx.elements()) {
      if (el.component || !el.ancestors.includes('nav')) continue
      const r = (literal(el.attrs.get('role')) || '').trim().toLowerCase()
      if (!/^(menu|menubar)$/.test(r)) continue
      ctx.report(el, `role="${r}" inside <nav>: site navigation is a list of links; menu roles promise arrow-key behaviour and hide the links' semantics.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[32] = (() => { const e = {};
const { mayHave, staticValue } = m[5];
const topOf = (el) => {
  let top = el
  while (top.parent) top = top.parent
  return top
}
const conditional = (el) => ['v-if', 'v-else', 'v-else-if'].some((a) => el.attrs.has(a))

e.default = {
  check(ctx) {
    const groups = new Map()
    for (const el of ctx.elements('nav')) {
      if (conditional(el)) continue
      const key = ctx.kind === 'html' ? 'page' : topOf(el)
      groups.set(key, [...(groups.get(key) || []), el])
    }
    for (const group of groups.values()) {
      if (group.length < 2) continue
      const seen = new Map()
      for (const el of group) {
        const label = staticValue(el, 'aria-label')?.trim().toLowerCase()
        if (!['aria-label', 'aria-labelledby', 'title'].some((a) => mayHave(el, a)))
          ctx.report(el, `This page part has ${group.length} <nav> elements and this one has no name; add aria-label.`)
        else if (label && seen.has(label)) ctx.report(el, `Two <nav> elements are both named "${label}" (line ${seen.get(label)}); give each its own name.`)
        else if (label) seen.set(label, el.line)
      }
    }
  }
}

return Object.assign(e, {  }) })();
m[33] = (() => { const e = {};
const outer = (el) => !el.component && (el.name === 'button' || (el.name === 'a' && el.attrs.has('href')))
const INNER = new Set(['button', 'input', 'select', 'textarea', 'summary'])

e.default = {
  check(ctx) {
    for (const el of ctx.elements()) {
      if (el.component || !(INNER.has(el.name) || outer(el))) continue
      if (el.name === 'input' && el.attrs.get('type')?.value.toLowerCase() === 'hidden') continue
      for (let p = el.parent; p; p = p.parent) {
        if (p.component || p.name === 'template') break
        if (!outer(p)) continue
        ctx.report(el, `<${el.name}> inside <${p.name}> (line ${p.line}) cannot be used on its own; place the two controls side by side.`)
        break
      }
    }
  }
}

return Object.assign(e, {  }) })();
m[34] = (() => { const e = {};
const { literal } = m[5];
e.default = {
  check(ctx) {
    for (const el of ctx.elements(['audio', 'video'])) {
      if (el.spread || !el.attrs.has('autoplay') || el.attrs.has('muted')) continue
      const auto = el.attrs.get('autoplay')
      if (auto.dynamic && !['true', 'autoplay', ''].includes(String(literal(auto)))) continue
      ctx.report(el, `<${el.name} autoplay> plays sound on load; add muted or let people start it.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[35] = (() => { const e = {};
const STATIC = new Set([
  'div',
  'span',
  'p',
  'li',
  'ul',
  'ol',
  'section',
  'article',
  'header',
  'footer',
  'main',
  'aside',
  'nav',
  'td',
  'tr',
  'th',
  'img',
  'i',
  'b',
  'strong',
  'em',
  'svg',
  'figure',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'dt',
  'dd',
  'label'
])

e.default = {
  check(ctx) {
    for (const el of ctx.elements()) {
      if (el.component || !STATIC.has(el.name) || el.spread) continue
      if (el.name === 'label') continue
      const has = (n) => el.attrs.has(n)
      if (!has('onclick') && !has('onmousedown')) continue
      const missing = []
      if (!has('role')) missing.push('role')
      if (!has('tabindex')) missing.push('tabindex')
      if (!has('onkeydown') && !has('onkeyup') && !has('onkeypress')) missing.push('a key handler')
      if (missing.length) ctx.report(el, `<${el.name}> has a click handler but no ${missing.join(', ')}; use a <button> or <a>.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[36] = (() => { const e = {};
const { literal } = m[5];
e.default = {
  check(ctx) {
    for (const el of ctx.elements('meta')) {
      if ((literal(el.attrs.get('http-equiv')) || '').trim().toLowerCase() !== 'refresh') continue
      const content = literal(el.attrs.get('content'))
      const m = content === null ? null : /^\s*(\d+(?:\.\d+)?)/.exec(content)
      if (m && Number(m[1]) > 0)
        ctx.report(el, `<meta http-equiv="refresh" content="${content.trim()}"> changes the page after ${m[1]} s; redirect on the server or let people choose.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[37] = (() => { const e = {};
const { literal } = m[5];
const INTERACTIVE = new Set(['a', 'button', 'input', 'select', 'textarea'])

function inside(el, parent) {
  for (let p = el.parent; p; p = p.parent) if (p === parent) return true
  return false
}

e.default = {
  check(ctx) {
    const all = ctx.elements()
    for (const el of all) {
      if (el.component || (literal(el.attrs.get('role')) || '').trim().toLowerCase() !== 'option') continue
      const inner = all.find((d) => !d.component && INTERACTIVE.has(d.name) && !(d.name === 'a' && !d.attrs.has('href')) && inside(d, el))
      if (inner) ctx.report(inner, `<${inner.name}> inside role="option"; options cannot hold controls, use a grid or move the action out.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[38] = (() => { const e = {};
e.default = {
  check(ctx) {
    const all = ctx.elements()
    for (const head of ctx.elements('head')) {
      const inside = all.filter((e) => e.ancestors.includes('head') && e.index > head.index && (head.end === undefined || e.index < head.end))
      if (inside.some((e) => e.component || e.name === 'slot')) continue
      if (!inside.some((e) => e.name === 'title' && (e.text || '').trim())) ctx.report(head, 'The document has no non-empty <title>.')
    }
  }
}

return Object.assign(e, {  }) })();
m[39] = (() => { const e = {};
const CANCELS = /preventDefault\s*\(|return\s+false/

e.default = {
  check(ctx) {
    for (const el of ctx.elements(['input', 'textarea'])) {
      const paste = el.attrs.get('onpaste')
      if (!paste || /clipboardData/.test(paste.value)) continue
      const modifier = /[.|]prevent(?:Default)?\b/.test(paste.raw)
      if ((modifier && !paste.value.trim()) || CANCELS.test(paste.value))
        ctx.report(paste, 'This handler blocks pasting, and with it password managers; remove it.')
    }
  }
}

return Object.assign(e, {  }) })();
m[40] = (() => { const e = {};
const { literal } = m[5];
e.default = {
  check(ctx) {
    for (const el of ctx.elements()) {
      if (el.component || el.spread || el.attrs.has('aria-expanded')) continue
      const popup = el.attrs.get('aria-haspopup')
      const role = (literal(el.attrs.get('role')) || '').trim().toLowerCase()
      if (popup && literal(popup) !== 'false')
        ctx.report(el, `<${el.name} aria-haspopup> has no aria-expanded; set it to true or false as the popup opens and closes.`)
      else if (role === 'combobox') ctx.report(el, `<${el.name} role="combobox"> has no aria-expanded; set it to true or false as the list opens and closes.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[41] = (() => { const e = {};
const { literal } = m[5];
e.default = {
  fix: 'suggest',
  check(ctx) {
    for (const el of ctx.elements()) {
      const v = literal(el.attrs.get('tabindex'))
      if (v !== null && Number(v) > 0)
        ctx.report(el, `tabindex="${v}" changes the Tab order; use 0 or -1.`, {
          suggest: 'no tabindex on links, buttons and fields; 0 on anything else, and the order in the source'
        })
    }
  }
}

return Object.assign(e, {  }) })();
m[42] = (() => { const e = {};
const NATIVE = {
  button: ['button', '<button type="button">'],
  link: ['a', '<a href>'],
  checkbox: ['input', '<input type="checkbox">'],
  radio: ['input', '<input type="radio">'],
  heading: [/^h[1-6]$/, '<h1>…<h6>'],
  list: [/^(ul|ol)$/, '<ul> or <ol>'],
  listitem: ['li', '<li>'],
  navigation: ['nav', '<nav>'],
  main: ['main', '<main>'],
  banner: ['header', '<header>'],
  contentinfo: ['footer', '<footer>'],
  complementary: ['aside', '<aside>'],
  textbox: [/^(input|textarea)$/, '<input> or <textarea>'],
  searchbox: ['input', '<input type="search">'],
  slider: ['input', '<input type="range">'],
  progressbar: ['progress', '<progress>']
}

e.default = {
  check(ctx) {
    for (const el of ctx.elements()) {
      if (el.component || el.spread) continue
      const role = el.attrs.get('role')
      if (!role || role.dynamic) continue
      const r = role.value.trim().toLowerCase().split(/\s+/)[0]
      const native = NATIVE[r]
      if (!native) continue
      const [match, label] = native
      const same = typeof match === 'string' ? el.name === match : match.test(el.name)
      if (!same) ctx.report(el, `<${el.name} role="${r}">: use ${label}, which brings the keyboard behaviour and states with it.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[43] = (() => { const e = {};
const { literal, mayHave } = m[5];
e.default = {
  check(ctx) {
    const labelled = new Set(ctx.elements('label').map((l) => literal(l.attrs.get('for'))))
    for (const el of ctx.elements()) {
      if (el.component) continue
      const role = literal(el.attrs.get('role'))
      if (!['progress', 'meter'].includes(el.name) && role !== 'progressbar' && role !== 'meter') continue
      if (['aria-label', 'aria-labelledby', 'title'].some((a) => mayHave(el, a)) || el.ancestors.includes('label')) continue
      const id = el.attrs.get('id')
      if (id && (ctx.kind !== 'html' || labelled.has(id.value))) continue
      ctx.report(el, `This ${role || el.name} has no name; add a <label> or aria-label that says what it measures.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[44] = (() => { const e = {};
const { parseCss } = m[0];
const { lineIndex, parseMarkup } = m[1];
const STYLE_KINDS = new Set(['css', 'scss', 'less'])
const MARKUP_KINDS = new Set(['html', 'vue', 'svelte', 'astro', 'angular'])
const cache = new WeakMap()

function styleSources(ctx) {
  if (cache.has(ctx.files)) return cache.get(ctx.files)
  const out = []
  for (const f of ctx.files) {
    if (STYLE_KINDS.has(f.kind)) {
      const text = ctx.read(f.path)
      const lineOf = lineIndex(text)
      out.push({ file: f.path, kind: f.kind, text, lineOf, blocks: parseCss(text, { scss: f.kind !== 'css', lineOf }).blocks })
    } else if (MARKUP_KINDS.has(f.kind)) {
      const text = ctx.read(f.path)
      if (!text.includes('<style')) continue
      const m = parseMarkup(text, f.kind)
      const blocks = []
      for (const st of m.styles) {
        if (!/^(css|scss|postcss|less)$/i.test(st.lang)) continue
        for (const block of parseCss(text.slice(st.start, st.end), { offset: st.start, lineOf: m.line, scss: st.lang !== 'css' }).blocks) blocks.push(block)
      }
      out.push({ file: f.path, kind: f.kind, text, lineOf: m.line, blocks })
    }
  }
  cache.set(ctx.files, out)
  return out
}

function normColour(v) {
  const s = v.trim().toLowerCase().replace(/\s*!default$/, '')
  let m = /^#([0-9a-f]{3,8})$/.exec(s)
  if (m) {
    const h = m[1]
    if (h.length === 3 || h.length === 4) return `#${[...h].map((c) => c + c).join('')}`
    return h.length === 6 || h.length === 8 ? s : null
  }
  m = /^(rgba?|hsla?|oklch|oklab|lab|lch|hwb)\([^()]*\)$/.exec(s)
  return m ? s.replace(/\s+/g, '') : null
}

function coloursIn(value) {
  const v = value.replace(/url\([^)]*\)/gi, '')
  return (v.match(/#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch|hwb)\([^()]*\)/g) || []).map(normColour).filter(Boolean)
}

function toPx(token) {
  const m = /^(-?\d*\.?\d+)(px|rem|em)$/.exec(token.trim())
  if (!m) return null
  const n = Number(m[1])
  return m[2] === 'px' ? n : n * 16
}

const GLOBAL_SCOPE = /^(:root|html|:host|body)\b|^\[data-(theme|mode|color-scheme)[^\]]*\]$|^\.(dark|light|theme-[\w-]+)$|^@theme\b/

function collectTokens(sources) {
  const out = []
  for (const src of sources) {
    for (const b of src.blocks) {
      const scope = [b.prelude, ...b.parents].filter((p) => !/^@(media|supports|layer|container)\b/.test(p))
      if (!scope.every((p) => p.split(',').every((sel) => GLOBAL_SCOPE.test(sel.trim())))) continue
      for (const d of b.decls)
        if (d.prop.startsWith('--')) out.push({ name: d.prop.slice(2), ref: `var(${d.prop})`, value: d.value, kind: 'custom', file: src.file, line: d.line })
    }
    const vars = src.kind === 'less' ? /^[ \t]*@([\w-]+)\s*:\s*([^;{}]+);/gm : src.kind === 'scss' ? /^[ \t]*\$([\w-]+)\s*:\s*([^;{}]+);/gm : null
    if (!vars) continue
    let m
    while ((m = vars.exec(src.text))) {
      const sigil = src.kind === 'less' ? '@' : '$'
      out.push({ name: m[1], ref: `${sigil}${m[1]}`, value: m[2].replace(/\s*!default\s*$/, '').trim(), kind: src.kind, file: src.file, line: src.lineOf(m.index) })
    }
  }
  return out
}

const SPACE_NAME = /(^|[-_])(space|spacing|spacer|gap|gutter)s?([-_]|$)/i
const SPACING_PROPS = /^(margin|padding)(-(top|right|bottom|left|inline|block)(-(start|end))?)?$|^(gap|row-gap|column-gap)$/
const OFFSET_PROPS = /^(top|right|bottom|left|inset(-(inline|block)(-(start|end))?)?)$/

const usableIn = (token, kind) => token.kind === 'custom' || token.kind === kind

function spacingScale(tokens) {
  const scale = new Map()
  for (const t of tokens) {
    if (!SPACE_NAME.test(t.name)) continue
    const px = toPx(t.value)
    if (px !== null && px > 0 && !scale.has(px)) scale.set(px, t)
  }
  return scale
}

return Object.assign(e, { styleSources, normColour, coloursIn, toPx, collectTokens, SPACE_NAME, SPACING_PROPS, OFFSET_PROPS, usableIn, spacingScale }) })();
m[45] = (() => { const e = {};
const { classTokens } = m[5];
const { fullSelector } = m[0];
const { parseMarkup } = m[1];
const { styleSources } = m[44];
const BAR = /(?:^|[.#_-])(?:header|navbar|nav-bar|topbar|top-bar|app-?bar|masthead)(?![\w-])|^nav(?![\w-])/i
const NOT_BAR = /table|thead|\bth\b|card|modal|dialog|drawer|side|panel|column|cell/i
const HANDLED = /scroll-(?:padding|margin)|scroll(?:Padding|Margin)|\bscroll-[pm][ty]?-/
const ZERO = /^0(?:px|rem)?(?:\s|$)|^env\(/

e.default = {
  check(ctx) {
    const sources = styleSources(ctx)
    if (sources.some((s) => HANDLED.test(s.text))) return
    const markup = ctx.files.filter((f) => ['html', 'jsx', 'vue', 'svelte', 'astro', 'angular'].includes(f.kind))
    if (markup.some((f) => HANDLED.test(ctx.read(f.path)))) return
    let first = null
    for (const src of sources) {
      for (const b of src.blocks) {
        if (b.atRule || b.parents.some((p) => /^@(?:media print|keyframes)/.test(p))) continue
        const get = (p) => b.decls.find((d) => d.prop === p)?.value
        const position = b.decls.find((d) => d.prop === 'position' && /^(?:sticky|fixed)$/.test(d.value))
        if (!position || !ZERO.test(get('top') ?? get('inset-block-start') ?? get('inset') ?? '')) continue
        if (get('bottom') !== undefined || get('inset-block-end') !== undefined || /^0(?:px)?$/.test(get('inset') ?? '')) continue
        if (/100(?:d|s|l)?vh|100%/.test(`${get('height')} ${get('min-height')} ${get('block-size')}`)) continue
        const selector = fullSelector(b)
        const last = selector
          .split(',')[0]
          .trim()
          .split(/[\s>+~]+/)
          .pop()
        if (!BAR.test(last) || NOT_BAR.test(selector)) continue
        first = { file: src.file, line: position.line, what: `${last} is ${position.value} at the top` }
        break
      }
      if (first) break
    }
    if (!first)
      for (const f of markup) {
        if (!/\b(?:sticky|fixed)\b/.test(ctx.read(f.path))) continue
        const el = parseMarkup(ctx.read(f.path), f.kind).elements.find((e) => {
          if (e.component || !['header', 'nav'].includes(e.name)) return false
          const cls = classTokens(e)
          return (
            cls.some((c) => c === 'sticky' || c === 'fixed') &&
            cls.some((c) => c === 'top-0' || c === 'inset-x-0') &&
            !cls.some((c) => /^(?:h-(?:screen|dvh|full)|bottom-0|inset-y-0)$/.test(c))
          )
        })
        if (el) {
          first = { file: f.path, line: el.line, what: `<${el.name}> sticks to the top` }
          break
        }
      }
    if (first)
      ctx.report(first, `${first.what} and nothing sets scroll-padding, so it can cover the focused element (WCAG 2.4.11); add scroll-padding-top on html.`)
  }
}

return Object.assign(e, {  }) })();
m[46] = (() => { const e = {};
const { literal } = m[5];
function inside(el, parent) {
  for (let p = el.parent; p; p = p.parent) if (p === parent) return true
  return false
}

e.default = {
  check(ctx) {
    const all = ctx.elements()
    for (const table of all) {
      if (table.component || table.name !== 'table' || table.spread) continue
      if (/^(presentation|none)$/i.test((literal(table.attrs.get('role')) || '').trim())) continue
      const inner = all.filter((d) => inside(d, table))
      if (inner.some((d) => d.component || d.spread)) continue
      if (inner.some((d) => d.name === 'th')) continue
      if (!inner.some((d) => d.name === 'td')) continue
      const thead = inner.find((d) => d.name === 'thead')
      if (thead && !inner.some((d) => d.name === 'td' && inside(d, thead))) continue
      ctx.report(table, '<table> has data cells but no <th>; mark the header row or column with <th scope="col|row">, or role="presentation" for layout.')
    }
  }
}

return Object.assign(e, {  }) })();
m[47] = (() => { const e = {};
const { literal } = m[5];
e.default = {
  check(ctx) {
    for (const el of ctx.elements()) {
      if (el.component || el.spread || el.attrs.has('aria-selected')) continue
      if ((literal(el.attrs.get('role')) || '').trim().toLowerCase() !== 'tab') continue
      ctx.report(el, `<${el.name} role="tab"> has no aria-selected; set true on the active tab and false on the others.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[48] = (() => { const e = {};
const { literal } = m[5];
/* True when the content between the start and end tag holds a {…} expression. */
function contentHasExpression(s, el) {
  if (el.end === undefined) return false
  let q = null
  let depth = 0
  let i = el.index + 1
  for (; i < el.end; i++) {
    const c = s[i]
    if (q) {
      if (c === q) q = null
    } else if (c === '"' || c === "'") q = c
    else if (c === '{') depth++
    else if (c === '}') depth--
    else if (c === '>' && depth <= 0) break
  }
  return s.slice(i + 1, el.end).includes('{')
}

e.default = {
  check(ctx) {
    const all = ctx.elements()
    for (const video of all) {
      if (video.component || video.name !== 'video' || video.spread) continue
      if (video.attrs.has('muted') || contentHasExpression(ctx.text, video)) continue
      let ok = false
      for (const el of all) {
        if (el.parent !== video) continue
        if (el.component || el.spread) ok = true
        if (el.name !== 'track') continue
        const kind = el.attrs.get('kind')
        if (kind?.dynamic && literal(kind) === null) ok = true
        else if (/^(captions|subtitles)$/i.test(literal(kind) || '')) ok = true
      }
      if (!ok) ctx.report(video, '<video> has no captions track; add <track kind="captions" srclang="…" src="….vtt">, unless the captions are burned in.')
    }
  }
}

return Object.assign(e, {  }) })();
m[49] = (() => { const e = {};
const { replaceAttr } = m[10];
const { staticValue } = m[5];
function blocksZoom(content) {
  const parts = Object.fromEntries(
    content
      .toLowerCase()
      .split(/[,;]/)
      .map((p) => p.split('=').map((x) => x.trim()))
      .filter((p) => p[0])
  )
  if (parts['user-scalable'] === 'no' || parts['user-scalable'] === '0') return 'user-scalable=no'
  const max = Number.parseFloat(parts['maximum-scale'])
  if (!Number.isNaN(max) && max < 2) return `maximum-scale=${parts['maximum-scale']}`
  return null
}

const PLAIN =
  /^(?:(?:width|height)=(?:device-width|device-height|\d{1,5})|(?:initial|minimum)-scale=\d{1,2}(?:\.\d{1,4})?|viewport-fit=(?:auto|contain|cover)|interactive-widget=(?:resizes-visual|resizes-content|overlays-content)|shrink-to-fit=(?:yes|no))$/

function fixOf(a) {
  const kept = a.value
    .split(/[,;]/)
    .map((p) =>
      p
        .trim()
        .toLowerCase()
        .replace(/\s*=\s*/, '=')
    )
    .filter((p) => p && !/^(user-scalable|maximum-scale)=/.test(p))
  return kept.length && kept.every((p) => PLAIN.test(p))
    ? { edits: [replaceAttr(a, 'content', kept.join(', '))] }
    : { suggest: 'take user-scalable and maximum-scale out of the content' }
}

e.default = {
  fix: 'edit',
  check(ctx) {
    for (const el of ctx.elements('meta')) {
      if ((staticValue(el, 'name') || '').toLowerCase() !== 'viewport') continue
      const content = staticValue(el, 'content') || ''
      const why = blocksZoom(content)
      if (why) ctx.report(el, `The viewport sets ${why}, which blocks zoom.`, fixOf(el.attrs.get('content')))
    }
    if (ctx.kind !== 'jsx') return
    const re = /\b(userScalable\s*:\s*false|maximumScale\s*:\s*(?:0?\.\d+|1(?:\.\d+)?)\b)/g
    for (const m of ctx.text.matchAll(re))
      ctx.report(ctx.lineOf(m.index), `The viewport export sets ${m[1].replace(/\s+/g, ' ')}, which blocks zoom.`, { suggest: 'remove this line' })
  }
}

return Object.assign(e, { blocksZoom }) })();
m[50] = (() => { const e = {};
e.default = {
  fix: 'edit',
  check(ctx) {
    for (const el of ctx.elements())
      for (const a of el.attrs.values())
        if (/^\(\[[^\]]+\]\)$/.test(a.raw))
          ctx.report(a.line, `${a.raw} binds an event, not both ways; write [(${a.raw.slice(2, -2)})].`, {
            edits: [{ start: a.start, end: a.start + a.raw.length, text: `[(${a.raw.slice(2, -2)})]` }]
          })
  }
}

return Object.assign(e, {  }) })();
m[51] = (() => { const e = {};
const OLD = /^(?:\*ngIf|\*ngFor|\*ngSwitchCase|\*ngSwitchDefault|\[ngSwitch\])$/

e.default = {
  check(ctx) {
    for (const el of ctx.elements()) {
      const a = [...el.attrs.values()].find((x) => OLD.test(x.raw))
      if (a) ctx.report(a.line, `${a.raw} is deprecated since Angular 20; use @if, @for or @switch (ng generate @angular/core:control-flow).`)
    }
  }
}

return Object.assign(e, {  }) })();
m[52] = (() => { const e = {};
const { withoutComments } = m[5];
const FOR = /@for\s*\(\s*([\w$]+)\s+of\s+[^;]*;\s*track\s+([^;)]+?)\s*[;)][^{]*\{/g
const PRIMITIVE =
  /^(?:length|at|charAt|codePointAt|concat|endsWith|includes|indexOf|localeCompare|padEnd|padStart|replace|replaceAll|slice|split|startsWith|substring|toFixed|toLowerCase|toString|toUpperCase|trim|trimEnd|trimStart|valueOf)\b/

function blockEnd(text, open) {
  let depth = 0
  for (let i = open; i < text.length; i++) {
    if (text[i] === '{') depth++
    else if (text[i] === '}' && --depth === 0) return i
  }
  return text.length
}

e.default = {
  check(ctx) {
    const text = withoutComments(ctx.text)
    FOR.lastIndex = 0
    for (const m of text.matchAll(FOR)) {
      const name = m[1]
      if (m[2].trim() !== name) continue
      const open = m.index + m[0].length - 1
      const body = text.slice(open, blockEnd(text, open))
      const props = [...body.matchAll(new RegExp(`(?<![\\w$.])${name.replace(/\$/g, '\\$')}\\s*\\??\\.\\s*([A-Za-z_$][\\w$]*)`, 'g'))]
      if (props.some((p) => !PRIMITIVE.test(p[1])))
        ctx.report(ctx.lineOf(m.index), `track ${name} tracks objects by identity; track a unique field such as ${name}.id.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[53] = (() => { const e = {};
e.default = {
  check(ctx) {
    for (const el of ctx.elements('img')) {
      if (el.attrs.has('ngsrc')) continue
      const src = el.attrs.get('src')
      if (!src || src.dynamic || /^\s*(?:data|blob):/i.test(src.value) || !src.value.trim()) continue
      ctx.report(el, `<img src="${src.value}"> skips NgOptimizedImage; use ngSrc with width and height (or fill).`)
    }
  }
}

return Object.assign(e, {  }) })();
m[54] = (() => { const e = {};
e.default = {
  check(ctx) {
    for (const el of ctx.elements()) {
      if (el.spread || !el.attrs.has('routerlinkactive')) continue
      if (el.attrs.has('ariacurrentwhenactive') || el.attrs.has('aria-current')) continue
      ctx.report(el, 'routerLinkActive only styles the link; add ariaCurrentWhenActive="page" so the current page is announced.')
    }
  }
}

return Object.assign(e, {  }) })();
m[55] = (() => { const e = {};
e.default = {
  check(ctx) {
    const seen = new Set()
    for (const tr of ctx.elements('tr')) {
      const table = tr.parent
      if (table?.name !== 'table' || seen.has(table)) continue
      seen.add(table)
      ctx.report(tr, '<tr> is a direct child of <table>; wrap the rows in <tbody> so hydration matches the browser DOM.')
    }
  }
}

return Object.assign(e, {  }) })();
m[56] = (() => { const e = {};
e.default = {
  check(ctx) {
    for (const el of ctx.elements()) {
      const a = el.attrs.get('client:only')
      if (!a || a.dynamic || a.value.trim()) continue
      ctx.report(el, `<${el.rawName} client:only> needs its framework as the value, for example client:only="react".`)
    }
  }
}

return Object.assign(e, {  }) })();
m[57] = (() => { const e = {};
e.default = {
  check(ctx) {
    const fm = /^\s*---\r?\n([\s\S]*?)\n---/.exec(ctx.text)
    if (!fm) return
    const astro = new Set()
    const re = /import\s+([\w$]+)\s+from\s+["'][^"']+\.astro["']/g
    for (const m of fm[1].matchAll(re)) astro.add(m[1])
    if (!astro.size) return
    for (const el of ctx.elements()) {
      if (!astro.has(el.rawName)) continue
      const directive = [...el.attrs.keys()].find((k) => k.startsWith('client:'))
      if (directive)
        ctx.report(el, `<${el.rawName}> is an Astro component; ${directive} has no client runtime to hydrate. Use a <script> or a framework component.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[58] = (() => { const e = {};
const REGEX_BEFORE = /[(,=:[!&|?{};+\-*%<>~^]$/
const REGEX_KEYWORDS = /(?:^|[^\w$.])(?:return|typeof|case|do|else|in|of|void|throw|delete|new|yield|await)$/
const SCRIPT = /<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi
const NOT_JS = /\btype\s*=\s*["']?(?:application\/(?:ld\+)?json|importmap|text\/(?:template|html|x-template)|speculationrules)/i

function scriptBlocks(ctx) {
  if (ctx.kind === 'jsx') return [{ text: ctx.text, offset: 0, ts: /\.tsx?$/i.test(ctx.file) }]
  const out = []
  if (ctx.kind === 'astro') {
    const fm = /^\s*---\r?\n([\s\S]*?)\n---/.exec(ctx.text)
    if (fm) out.push({ text: fm[1], offset: fm.index + fm[0].indexOf(fm[1]), ts: true })
  }
  if (!['html', 'vue', 'svelte', 'astro'].includes(ctx.kind)) return out
  SCRIPT.lastIndex = 0
  let m
  while ((m = SCRIPT.exec(ctx.text))) {
    if (NOT_JS.test(m[1]) || /\bsrc\s*=/.test(m[1])) continue
    out.push({ text: m[2], offset: m.index + m[0].indexOf('>') + 1, ts: /\blang\s*=\s*["']?ts\b/.test(m[1]) || ctx.kind === 'astro' })
  }
  return out
}

function blank(text) {
  const out = text.split('')
  const n = text.length
  const wipe = (a, b) => {
    for (let k = a; k < b && k < n; k++) if (out[k] !== '\n') out[k] = ' '
  }
  let last = ''
  const templates = []
  let depth = 0
  let i = 0
  while (i < n) {
    const c = text[i]
    if (c === '/' && text[i + 1] === '/') {
      const e = text.indexOf('\n', i)
      const end = e === -1 ? n : e
      wipe(i, end)
      i = end
      continue
    }
    if (c === '/' && text[i + 1] === '*') {
      const e = text.indexOf('*/', i + 2)
      const end = e === -1 ? n : e + 2
      wipe(i, end)
      i = end
      continue
    }
    if (c === '"' || c === "'") {
      let j = i + 1
      while (j < n && text[j] !== c && text[j] !== '\n') j += text[j] === '\\' ? 2 : 1
      wipe(i + 1, j)
      i = j + 1
      last = c
      continue
    }
    if (c === '`' || (c === '}' && templates.length && templates[templates.length - 1] === depth)) {
      if (c === '}') templates.pop()
      let j = i + 1
      while (j < n && text[j] !== '`' && !(text[j] === '$' && text[j + 1] === '{')) j += text[j] === '\\' ? 2 : 1
      wipe(i + 1, j)
      if (text[j] === '$') {
        templates.push(depth)
        i = j + 2
        last = '{'
      } else {
        i = j + 1
        last = '`'
      }
      continue
    }
    if (c === '/' && text[i - 1] !== '<' && text[i + 1] !== '>') {
      const before = text.slice(Math.max(0, i - 12), i).trimEnd()
      if (!before || REGEX_BEFORE.test(before) || REGEX_KEYWORDS.test(before)) {
        let j = i + 1
        let cls = false
        while (j < n && text[j] !== '\n') {
          if (text[j] === '\\') j++
          else if (text[j] === '[') cls = true
          else if (text[j] === ']') cls = false
          else if (text[j] === '/' && !cls) break
          j++
        }
        if (text[j] === '/') {
          wipe(i + 1, j)
          i = j + 1
          last = '/'
          continue
        }
      }
    }
    if (c === '{') depth++
    else if (c === '}') depth--
    if (!/\s/.test(c)) last = c
    i++
  }
  return out.join('')
}

function findInCode(ctx, re) {
  const found = []
  for (const block of scriptBlocks(ctx)) {
    const code = blank(block.text)
    re.lastIndex = 0
    let m
    while ((m = re.exec(code))) {
      found.push({ match: m, index: block.offset + m.index, code, offset: block.offset, ts: block.ts, raw: block.text })
      if (m[0] === '') re.lastIndex++
    }
  }
  return found
}

function findInRaw(ctx, re) {
  const found = []
  for (const block of scriptBlocks(ctx)) {
    const code = blank(block.text)
    re.lastIndex = 0
    let m
    while ((m = re.exec(block.text))) {
      if (code[m.index] === block.text[m.index]) found.push({ match: m, index: block.offset + m.index, at: m.index, code, offset: block.offset, ts: block.ts, raw: block.text })
      if (m[0] === '') re.lastIndex++
    }
  }
  return found
}

function splitArgs(code, open, close) {
  const out = []
  let depth = 0
  let start = open + 1
  for (let i = open + 1; i < close - 1; i++) {
    const c = code[i]
    if ('([{'.includes(c)) depth++
    else if (')]}'.includes(c)) depth--
    else if (c === ',' && depth === 0) {
      out.push({ start, end: i })
      start = i + 1
    }
  }
  if (code.slice(start, close - 1).trim()) out.push({ start, end: close - 1 })
  return out
}

function closing(code, open) {
  const pairs = { '(': ')', '[': ']', '{': '}' }
  const stack = []
  for (let i = open; i < code.length; i++) {
    const c = code[i]
    if (pairs[c]) stack.push(pairs[c])
    else if (c === ')' || c === ']' || c === '}') {
      if (stack.pop() !== c) return -1
      if (stack.length === 0) return i + 1
    }
  }
  return -1
}

return Object.assign(e, { scriptBlocks, blank, findInCode, findInRaw, splitArgs, closing }) })();
m[59] = (() => { const e = {};
const { findInCode } = m[58];
e.default = {
  check(ctx) {
    for (const f of findInCode(ctx, /(?<![\w$])PUBLIC_\w*?(?:SECRET|PRIVATE|PASSWORD|PASSWD|SERVICE_ROLE)\w*/g))
      ctx.report(ctx.lineOf(f.index), `${f.match[0]} is built into client code; drop the PUBLIC_ prefix and import it from astro:env/server.`)
  }
}

return Object.assign(e, {  }) })();
m[60] = (() => { const e = {};
const DATA = /json|importmap|speculationrules|partytown/i

e.default = {
  check(ctx) {
    for (const el of ctx.elements('script')) {
      if (el.attrs.has('is:inline') || el.spread) continue
      if (DATA.test(el.attrs.get('type')?.value || '')) continue
      const src = el.attrs.get('src')
      if (src && /^(?:https?:)?\/\//.test(src.value)) continue
      const extra = [...el.attrs.keys()].filter((k) => k !== 'src')
      if (!extra.length) continue
      const message = extra.includes('define:vars')
        ? 'define:vars makes this script inline and repeated per instance; pass values with data-* attributes instead.'
        : `The ${extra[0]} attribute makes Astro skip processing this script (no bundling, TypeScript or dedupe); remove it or write is:inline.`
      ctx.report(el, message)
    }
  }
}

return Object.assign(e, {  }) })();
m[61] = (() => { const e = {};
e.default = {
  check(ctx) {
    const all = ctx.elements()
    for (const el of all) {
      if (!el.attrs.has('server:defer') || el.spread) continue
      const fallback = all.some((c) => c.parent === el && c.attrs.get('slot')?.value === 'fallback')
      if (!fallback) ctx.report(el, `<${el.rawName} server:defer> has no slot="fallback" child; its space stays empty until the island loads.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[62] = (() => { const e = {};
const LAYOUT = /^(width|height|min-width|min-height|inline-size|block-size|top|left|right|bottom|inset(-[a-z-]+)?|margin(-[a-z-]+)?|padding(-[a-z-]+)?)$/

e.default = {
  check(ctx) {
    const keyframesSeen = new Set()
    for (const b of ctx.css()) {
      for (const d of b.decls) {
        if (d.prop !== 'transition' && d.prop !== 'transition-property') continue
        const props = d.value.split(',').map((part) => part.trim().split(/\s+/)[0])
        const bad = props.find((p) => LAYOUT.test(p))
        if (bad) ctx.report(d.line, `Transitioning ${bad} re-runs layout on every frame; animate transform (translate, scale) or opacity instead.`)
      }
      const kf = b.parents.find((p) => /^@(-\w+-)?keyframes\b/.test(p))
      if (!kf || keyframesSeen.has(kf)) continue
      const d = b.decls.find((x) => LAYOUT.test(x.prop))
      if (d) {
        keyframesSeen.add(kf)
        ctx.report(d.line, `${kf} animates ${d.prop}, which re-runs layout on every frame; use transform or opacity.`)
      }
    }
  }
}

return Object.assign(e, {  }) })();
m[63] = (() => { const e = {};
const RESET = /^animation-(timeline|range(-start|-end)?)$/

e.default = {
  check(ctx) {
    for (const b of ctx.css()) {
      const last = b.decls.findLastIndex((d) => d.prop === 'animation' && !/\b(scroll|view)\(|(?:^|\s)--/.test(d.value))
      const early = b.decls.find((d, i) => i < last && RESET.test(d.prop) && !d.important)
      if (!early || b.decls.some((d, i) => i > last && d.prop === early.prop)) continue
      ctx.report(early.line, `The animation shorthand below resets ${early.prop}; write animation first.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[64] = (() => { const e = {};
const URL = /url\(\s*(['"]?)([^'")]+)\1\s*\)/g

e.default = {
  check(ctx) {
    const helpers = ctx.helpers || ctx.profile?.helpers || {}
    const icons = Boolean(helpers['icon-classes'] || helpers['icon-sprite'])
    for (const b of ctx.css())
      for (const d of b.decls)
        for (const m of d.value.matchAll(URL)) {
          const url = m[2].trim()
          const root = url.startsWith('/') && !url.startsWith('//') && !url.startsWith('/src/')
          if (!root && !/(^|\/)public\//.test(url)) continue
          if (icons && /\.svg(\?|#|$)/i.test(url) && /icon/i.test(url)) continue
          ctx.report(
            d.line,
            `url(${url}) is a hard-coded path to a public file: it gets no content hash, and not every framework adds the base path to it; use a path relative to this file or the project's asset alias.`
          )
        }
  }
}

return Object.assign(e, {  }) })();
m[65] = (() => { const e = {};
const { fullSelector } = m[0];
const { classTokens } = m[5];
const OPEN = /\[open\]|:open\b|:modal\b|:popover-open\b/
const HIDES = /:not\(\s*(?:\[open\]|:open|:popover-open)\s*\)/
const KEEPS = /^(none|revert|revert-layer|inherit)$|var\(|[#$@]/
const TW_DISPLAY = /^(flex|grid|block|inline-flex|inline-grid|inline-block|contents|table)$/

function subject(selector) {
  let depth = 0
  let start = 0
  for (let i = 0; i < selector.length; i++) {
    const c = selector[i]
    if (c === '(' || c === '[') depth++
    else if (c === ')' || c === ']') depth--
    else if (depth === 0 && /[\s>+~]/.test(c)) start = i + 1
  }
  return selector.slice(start)
}

e.default = {
  check(ctx) {
    const blocks = ctx.css().filter((b) => !b.atRule)
    const display = blocks.map((b) => ({ b, d: b.decls.find((x) => x.prop === 'display') })).filter((x) => x.d)
    if (!display.some(({ b, d }) => d.value === 'none' && HIDES.test(fullSelector(b))))
      for (const { b, d } of display) {
        if (KEEPS.test(d.value)) continue
        const bad = fullSelector(b)
          .split(/,(?![^(]*\))/)
          .map((s) => s.trim())
          .find((s) => {
            const last = subject(s)
            return !OPEN.test(s) && !last.includes('::') && (/^dialog(?![-\w])/i.test(last) || /\[popover[\]=~|^$*]/i.test(last))
          })
        if (bad)
          ctx.report(
            d.line,
            `"${bad}" sets display: ${d.value}, which also shows it while it is closed; set display on the open state ([open] or :popover-open).`
          )
      }
    if (['css', 'scss', 'less'].includes(ctx.kind)) return
    for (const el of ctx.elements()) {
      if (el.component || el.spread || el.attrs.has('open') || !(el.name === 'dialog' || el.attrs.has('popover'))) continue
      const cls = classTokens(el).find((c) => TW_DISPLAY.test(c))
      if (cls)
        ctx.report(
          el,
          `The class "${cls}" sets display on the closed ${el.name === 'dialog' ? 'dialog' : 'popover'} too, so it is always visible; use open:${cls}.`
        )
    }
  }
}

return Object.assign(e, {  }) })();
m[66] = (() => { const e = {};
const { styleSources } = m[44];
const SETS_SCHEME = /(?<!prefers-)color-scheme\s*["']?\s*[:,=]|name=["']color-scheme["']|colorScheme|\bscheme-(?:dark|light|normal|only)/
const COLOURS = /^(?:color|background(?:-color)?|--.*)$/

e.default = {
  check(ctx) {
    let first = null
    for (const src of styleSources(ctx)) {
      if (SETS_SCHEME.test(src.text)) return
      if (first) continue
      const block = src.blocks.find(
        (b) => [b.prelude, ...b.parents].some((p) => /^@media.*prefers-color-scheme:\s*dark/.test(p)) && b.decls.some((d) => COLOURS.test(d.prop))
      )
      if (block) first = { file: src.file, line: block.line }
    }
    if (!first) return
    for (const f of ctx.files) if (['html', 'jsx', 'ts', 'vue', 'svelte', 'astro'].includes(f.kind) && SETS_SCHEME.test(ctx.read(f.path))) return
    ctx.report(first, 'This dark theme never sets color-scheme, so form controls and scrollbars stay light; add color-scheme: light dark to :root.')
  }
}

return Object.assign(e, {  }) })();
m[67] = (() => { const e = {};
const { styleSources } = m[44];
const SIZE = /\(\s*(?:not\s*\(\s*)?[^()]*\b(?:width|height|inline-size|block-size|aspect-ratio|orientation)\b/
const NAMED = /^@container\s+(?!(?:not|style|scroll-state)\b)([-\w]+)\s*\(/
const DYNAMIC = /[#$@]|var\(/

e.default = {
  check(ctx) {
    const names = new Set()
    const queries = []
    let containers = false
    let anyName = false
    for (const src of styleSources(ctx))
      for (const b of src.blocks) {
        if (b.atRule === 'container' && !DYNAMIC.test(b.prelude.slice(1))) queries.push({ file: src.file, line: b.line, prelude: b.prelude })
        for (const d of b.decls) {
          if (d.prop === 'container-type' && d.value !== 'normal') containers = true
          else if (d.prop === 'container') {
            const [name, type] = d.value.split('/').map((s) => s.trim())
            if (type && type !== 'normal') containers = true
            if (DYNAMIC.test(d.value)) anyName = containers = true
            for (const n of name.split(/\s+/)) names.add(n)
          } else if (d.prop === 'container-name') {
            if (DYNAMIC.test(d.value)) anyName = true
            for (const n of d.value.split(/\s+/)) names.add(n)
          }
        }
      }
    const sized = queries.filter((q) => SIZE.test(q.prelude))
    if (!sized.length) return
    for (const f of ctx.files) {
      if (!['jsx', 'ts', 'vue', 'svelte', 'astro', 'html', 'angular'].includes(f.kind)) continue
      const text = ctx.read(f.path)
      for (const m of text.matchAll(/(?<![-\w])@container(?:-size)?(?:\/([-\w]+))?(?=[\s"'`])(?!\s*(?:[-\w]+\s*)?\()/g)) {
        containers = true
        if (m[1]) names.add(m[1])
      }
      if (/\bcontainer(?:Type|Name)?\s*:\s*['"`]|\bcontainer-(?:type|name)\b/.test(text) && !/<style/.test(text)) containers = anyName = true
    }
    const seen = new Set()
    for (const q of sized) {
      const name = NAMED.exec(q.prelude)?.[1]
      if (!containers) {
        if (seen.has(q.file)) continue
        seen.add(q.file)
        ctx.report(
          q,
          'No element of the project is a query container, so this never applies; add container-type: inline-size to the parent of what it changes.'
        )
      } else if (name && !anyName && !names.has(name))
        ctx.report(q, `No container is named "${name}"; declare container: ${name} / inline-size on the ancestor or fix the name.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[68] = (() => { const e = {};
const SIZED = /^(height|block-size|min-height|min-block-size|aspect-ratio|inset|grid-row|grid-area)$/

e.default = {
  check(ctx) {
    for (const b of ctx.css()) {
      const d = b.decls.find((x) => (x.prop === 'container-type' && x.value === 'size') || (x.prop === 'container' && /\/\s*size\s*$/.test(x.value)))
      if (!d || b.decls.some((x) => SIZED.test(x.prop))) continue
      ctx.report(d.line, `container-type: size makes the element ignore its content's height and collapse; use inline-size unless you also set a height.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[69] = (() => { const e = {};
const { collectTokens, coloursIn, normColour, SPACING_PROPS, styleSources, SPACE_NAME, toPx, usableIn } = m[44];
const REPEATS = 3

e.default = {
  check(ctx) {
    const sources = styleSources(ctx)
    const tokens = collectTokens(sources)
    const colourTokens = new Map()
    const spaceTokens = new Map()
    const add = (map, key, t) => map.set(key, [...(map.get(key) || []), t])
    for (const t of tokens) {
      const c = normColour(t.value)
      if (c) add(colourTokens, c, t)
      const px = SPACE_NAME.test(t.name) ? toPx(t.value) : null
      if (px) add(spaceTokens, px, t)
    }
    const name = (list, kind) => {
      const refs = [...new Set(list.filter((t) => usableIn(t, kind)).map((t) => t.ref))]
      if (refs.length === 0) return null
      return refs.length === 1 ? `the value of ${refs[0]}; use the token` : `the value of ${refs.slice(0, 3).join(', ')}; use the one meant for this role`
    }
    const seen = new Map()
    for (const src of sources)
      for (const b of src.blocks) {
        if (b.atRule === 'font-face' || [...b.parents, b.prelude].some((p) => /forced-colors/.test(p))) continue
        for (const d of b.decls) {
          if (d.prop.startsWith('--') || d.prop.startsWith('$') || d.prop.startsWith('@')) continue
          const at = { file: src.file, line: d.line }
          const colours = coloursIn(d.value)
          const hit = colours.find((c) => colourTokens.has(c) && name(colourTokens.get(c), src.kind))
          if (hit) {
            ctx.report(at, `${hit} is ${name(colourTokens.get(hit), src.kind)}.`)
            continue
          }
          for (const c of colours) {
            if (!seen.has(c)) seen.set(c, [])
            seen.get(c).push(at)
          }
          if (SPACING_PROPS.test(d.prop) && !d.value.includes('(')) {
            const len = d.value.split(/\s+/).find((p) => {
              const px = toPx(p)
              return px !== null && spaceTokens.has(Math.abs(px)) && name(spaceTokens.get(Math.abs(px)), src.kind)
            })
            if (len) ctx.report(at, `${d.prop}: ${len} is ${name(spaceTokens.get(Math.abs(toPx(len))), src.kind)}.`)
          }
        }
      }
    for (const [c, uses] of seen)
      if (uses.length >= REPEATS)
        ctx.report(uses[0], `${c} is written ${uses.length} times; define it once as a token (a custom property such as --color-…) and use var().`)
  }
}

return Object.assign(e, {  }) })();
m[70] = (() => { const e = {};
const DISCRETE = /(?:^|\s)(display|overlay|content-visibility)(?=\s|$)/

e.default = {
  check(ctx) {
    if (/transition-behavior\s*:/.test(ctx.text)) return
    for (const b of ctx.css())
      for (const d of b.decls) {
        if (d.prop !== 'transition') continue
        const part = d.value.split(/,(?![^(]*\))/).find((p) => DISCRETE.test(p.trim()) && !/allow-discrete/.test(p))
        if (part) {
          const name = DISCRETE.exec(part.trim())[1]
          ctx.report(
            d.line,
            `${name} does not transition without allow-discrete, so the element disappears before the exit animation; write "${part.trim()} allow-discrete".`
          )
        }
      }
  }
}

return Object.assign(e, {  }) })();
m[71] = (() => { const e = {};
e.default = {
  check(ctx) {
    for (const b of ctx.css())
      for (const d of b.decls) {
        if (d.prop !== 'grid-template-areas' || /var\(|[#$@]/.test(d.value)) continue
        const rows = [...d.value.matchAll(/"([^"]*)"|'([^']*)'/g)].map((m) => (m[1] ?? m[2]).trim().split(/\s+/))
        if (!rows.length) continue
        const odd = rows.findIndex((r) => r.length !== rows[0].length)
        if (odd > 0) {
          ctx.report(d, `Row ${odd + 1} has ${rows[odd].length} cells and row 1 has ${rows[0].length}, so the browser drops the whole declaration.`)
          continue
        }
        const box = new Map()
        rows.forEach((row, y) => {
          row.forEach((name, x) => {
            if (/^\.+$/.test(name)) return
            const a = box.get(name) || { x1: x, x2: x, y1: y, y2: y, n: 0 }
            box.set(name, { x1: Math.min(a.x1, x), x2: Math.max(a.x2, x), y1: a.y1, y2: y, n: a.n + 1 })
          })
        })
        for (const [name, a] of box)
          if ((a.x2 - a.x1 + 1) * (a.y2 - a.y1 + 1) !== a.n) {
            ctx.report(d, `The area "${name}" is not one rectangle, so the browser drops the whole declaration.`)
            break
          }
      }
  }
}

return Object.assign(e, {  }) })();
m[72] = (() => { const e = {};
const PSEUDO = /::[a-z-]+|(?<!:):(?:before|after|first-line|first-letter)\b/i

function* args(selector) {
  for (const m of selector.matchAll(/:has\(/gi)) {
    let depth = 1
    let i = m.index + m[0].length
    const start = i
    for (; i < selector.length && depth; i++) depth += selector[i] === '(' ? 1 : selector[i] === ')' ? -1 : 0
    yield selector.slice(start, i - 1)
  }
}

e.default = {
  check(ctx) {
    for (const b of ctx.css()) {
      if (b.atRule || !/:has\(/i.test(b.prelude) || /::(?:v|ng)-deep/.test(b.prelude)) continue
      for (const arg of args(b.prelude)) {
        const pseudo = PSEUDO.exec(arg.replace(/\[[^\]]*\]/g, ''))
        if (/:has\(/i.test(arg))
          ctx.report(b.line, `"${b.prelude}": :has() inside :has() is invalid, so the browser drops this rule; write one :has() or chain two.`)
        else if (pseudo) ctx.report(b.line, `"${b.prelude}": ${pseudo[0]} is not allowed inside :has(), so the browser drops this rule.`)
        else continue
        break
      }
    }
  }
}

return Object.assign(e, {  }) })();
m[73] = (() => { const e = {};
const PROPS = /^(-webkit-)?(background(-image)?|mask(-image)?|content|list-style(-image)?|border-image(-source)?)$/
const URL = /url\(\s*(['"]?)([^'")]+)\1\s*\)/g

function iconSet(ctx) {
  const helpers = ctx.helpers || ctx.profile?.helpers || {}
  const named = helpers['icon-classes'] || helpers['icon-sprite']
  if (named) return named
  const prefix = /(?:^|[\s,{}])\.(icon-|i-)[\w-]+/.exec(ctx.text)?.[1]
  if (prefix) return { prefix }
  if (/@(use|import|forward)\s+['"][^'"]*icon/i.test(ctx.text) || /@include\s+[\w.-]*icon/i.test(ctx.text)) return {}
  return null
}

e.default = {
  check(ctx) {
    const set = iconSet(ctx)
    if (!set) return
    for (const b of ctx.css())
      for (const d of b.decls) {
        if (!PROPS.test(d.prop)) continue
        for (const m of d.value.matchAll(URL)) {
          const url = m[2]
          if (!/\.svg(\?|#|$)/i.test(url) || url.startsWith('data:')) continue
          const name = url
            .split(/[?#]/)[0]
            .split('/')
            .pop()
            .replace(/\.svg$/i, '')
          if (!(/(^|\/)icons?\//i.test(url) || /^(icon|ic)[-_]/i.test(name) || /mask|content|list-style/.test(d.prop))) continue
          const use = set.prefix ? `the generated class .${set.prefix}${name.replace(/^(icon|ic)[-_]/i, '')}` : "the icon set's class or mixin"
          ctx.report(d.line, `${d.prop} points at the icon file ${url}; use ${use}, which the build regenerates from the source SVGs.`)
        }
      }
  }
}

return Object.assign(e, {  }) })();
m[74] = (() => { const e = {};
const blankOut = (s) => s.replace(/\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/g, (m) => m.replace(/[^\n]/g, ' '))
const ALLOWED = /^@(?:charset|import|layer)\b/i

e.default = {
  check(ctx) {
    const s = blankOut(ctx.text)
    let depth = 0
    let start = 0
    let blocked = false
    for (let i = 0; i < s.length; i++) {
      const c = s[i]
      if (c === '{') {
        depth++
        blocked = true
      } else if (c === '}') {
        depth = Math.max(0, depth - 1)
        start = i + 1
      } else if (c === ';' && depth === 0) {
        const statement = s.slice(start, i).trim()
        const at = start + s.slice(start, i).search(/\S/)
        if (/^@import\b/i.test(statement) && blocked)
          ctx.report(ctx.lineOf(at), 'The browser ignores an @import after other rules; move it to the top of the file.')
        else if (statement && !ALLOWED.test(statement)) blocked = true
        start = i + 1
      }
    }
  }
}

return Object.assign(e, {  }) })();
m[75] = (() => { const e = {};
const { styleSources } = m[44];
const READ_KINDS = new Set(['css', 'scss', 'less', 'jsx', 'ts', 'vue', 'svelte', 'astro', 'html', 'angular'])

function distance(a, b, max = 2) {
  if (Math.abs(a.length - b.length) > max) return max + 1
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    const row = [i]
    for (let j = 1; j <= b.length; j++) row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
    prev = row
  }
  return prev[b.length]
}

/* Not a typo: two steps of a scale (a different number), two families (--ast-x, --st-x), a longer name (--x-color, --x-colored). */
const sameButNumber = (a, b) => a.replace(/\d+/g, '#') === b.replace(/\d+/g, '#')
const family = (name) => name.split('-')[2]

e.default = {
  check(ctx) {
    const written = new Set()
    for (const f of ctx.files) {
      if (!READ_KINDS.has(f.kind)) continue
      for (const m of ctx.read(f.path).matchAll(/(var\(\s*)?(--[A-Za-z][\w-]*)/g)) if (!m[1]) written.add(m[2])
    }
    const defined = new Set()
    const sources = styleSources(ctx)
    for (const src of sources) for (const b of src.blocks) for (const d of b.decls) if (d.prop.startsWith('--')) defined.add(d.prop)
    for (const src of sources)
      for (const b of src.blocks)
        for (const d of b.decls)
          for (const m of d.value.matchAll(/var\(\s*(--[A-Za-z][\w-]*)\s*\)/g)) {
            const name = m[1]
            if (written.has(name) || defined.has(name.toLowerCase()) || name.length < 6) continue
            const near = [...defined].find(
              (n) =>
                !sameButNumber(n, name) &&
                family(n) === family(name) &&
                !n.startsWith(name) &&
                !name.startsWith(n) &&
                distance(n, name) <= (name.length < 10 ? 1 : 2)
            )
            if (near) ctx.report({ file: src.file, line: d.line }, `${name} is not defined anywhere; did you mean ${near}?`)
          }
  }
}

return Object.assign(e, { distance }) })();
m[76] = (() => { const e = {};
const { styleSources } = m[44];
const { distance } = m[75];
const WORDS =
  /^(?:none|initial|inherit|unset|revert|revert-layer|infinite|normal|reverse|alternate|alternate-reverse|forwards|backwards|both|running|paused|linear|ease|ease-in|ease-out|ease-in-out|step-start|step-end|auto|replace|add|accumulate)$/

e.default = {
  check(ctx) {
    const sources = styleSources(ctx)
    const names = new Set()
    for (const src of sources)
      for (const b of src.blocks) {
        const m = /^@(?:-webkit-)?keyframes\s+["']?([\w-]+)/.exec(b.prelude)
        if (m) names.add(m[1])
      }
    if (!names.size) return
    for (const src of sources)
      for (const b of src.blocks)
        for (const d of b.decls) {
          if (d.prop !== 'animation' && d.prop !== 'animation-name') continue
          const plain = d.value.replace(/[\w-]+\([^()]*(?:\([^()]*\)[^()]*)*\)/g, ' ')
          for (const word of plain.split(/[\s,]+/)) {
            if (!/^-?[A-Za-z_][\w-]*$/.test(word) || word.startsWith('--') || WORDS.test(word) || names.has(word) || word.length < 5) continue
            const near = [...names].find((n) => distance(n, word) <= (word.length < 8 ? 1 : 2) && n.replace(/\d+/g, '') !== word.replace(/\d+/g, ''))
            if (near) ctx.report({ file: src.file, line: d.line }, `No @keyframes is called "${word}"; did you mean "${near}"?`)
          }
        }
  }
}

return Object.assign(e, {  }) })();
m[77] = (() => { const e = {};
const { styleSources } = m[44];
e.default = {
  check(ctx) {
    const sources = styleSources(ctx)
    let first = null
    for (const src of sources)
      for (const b of src.blocks)
        for (const d of b.decls) {
          if (d.prop === 'color-scheme') return
          if (!first && /\blight-dark\(/.test(d.value)) first = { file: src.file, line: d.line }
        }
    if (!first) return
    for (const f of ctx.files) {
      if (!['html', 'jsx', 'ts', 'vue', 'svelte', 'astro', 'angular'].includes(f.kind)) continue
      const text = ctx.read(f.path)
      if (/name=["']color-scheme["']|\bcolorScheme\s*:/.test(text)) return
    }
    ctx.report(first, 'light-dark() picks a value only when the element has a color-scheme; add color-scheme: light dark on :root.')
  }
}

return Object.assign(e, {  }) })();
m[78] = (() => { const e = {};
const PROP =
  /^(anchor-name|position-anchor|position-area|position-try(-fallbacks|-order)?|position-visibility|animation-timeline|scroll-timeline(-name|-axis)?|view-timeline(-name|-axis|-inset)?|animation-range(-start|-end)?)$/
const VALUE = /\banchor(-size)?\(/

e.default = {
  check(ctx) {
    for (const b of ctx.css()) {
      if ([...b.parents, b.prelude].some((p) => p.startsWith('@supports'))) continue
      const d = b.decls.find((x) => PROP.test(x.prop) || VALUE.test(x.value))
      if (d) ctx.report(d.line, `${d.prop} is not supported in every current browser; put it in @supports and keep a working fallback outside.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[79] = (() => { const e = {};
e.default = {
  check(ctx) {
    if (ctx.kind !== 'css' || JSON.stringify(ctx.profile || {}).includes('postcss-nested')) return
    for (const b of ctx.css()) {
      if (!b.parents.length || b.atRule) continue
      const m = /(^|,\s*)&([\w-]+)/.exec(b.prelude)
      if (m)
        ctx.report(
          b.line,
          `"${b.prelude}" joins "&" and "${m[2]}"; native CSS nesting cannot build class names, so the rule is dropped. Write the full selector.`
        )
    }
  }
}

return Object.assign(e, {  }) })();
m[80] = (() => { const e = {};
const LENGTH = /^\d*\.?\d+(px|rem|em|pt)$/
const toPx = (v) => Number.parseFloat(v) * (/px$/.test(v) ? 1 : /pt$/.test(v) ? 4 / 3 : 16)
const MEDIA = /(^|[\s.#_-])(img|video|svg|canvas|iframe|picture|avatar|icon|logo|thumb|thumbnail|image|media)([\s.:_-]|$)/i

e.default = {
  check(ctx) {
    for (const b of ctx.css()) {
      if (b.atRule || MEDIA.test(b.prelude)) continue
      const h = b.decls.find((d) => (d.prop === 'height' || d.prop === 'block-size') && LENGTH.test(d.value) && toPx(d.value) >= 24)
      if (!h) continue
      const hidden = b.decls.some((d) => /^overflow(-y|-block)?$/.test(d.prop) && /\b(hidden|clip)\b/.test(d.value))
      const fixedWidth = b.decls.some((d) => (d.prop === 'width' || d.prop === 'inline-size') && LENGTH.test(d.value))
      const clamp = b.decls.some((d) => /line-clamp$/.test(d.prop))
      if (hidden && !fixedWidth && !clamp)
        ctx.report(
          h.line,
          `${h.prop}: ${h.value} with hidden overflow clips text when it is enlarged or spaced; use min-height and let the content set the height.`
        )
    }
  }
}

return Object.assign(e, {  }) })();
m[81] = (() => { const e = {};
const LAYOUT_SELECTOR = /(^|[\s.#_-])(col|cols|column|columns|row|grid|sidebar|layout|main|aside)([\s.:_-]|$)/i

e.default = {
  check(ctx) {
    for (const b of ctx.css()) {
      if (b.atRule) continue
      const fl = b.decls.find((d) => d.prop === 'float' && /^(left|right|inline-start|inline-end)$/.test(d.value))
      if (fl) {
        const pct = b.decls.some((d) => /^(width|flex-basis|inline-size)$/.test(d.prop) && /^\d*\.?\d+%$/.test(d.value))
        if (pct || LAYOUT_SELECTOR.test(b.prelude)) ctx.report(fl.line, `float builds a layout column in "${b.prelude}"; use display: grid or flex with gap.`)
      }
      if (/::?after/.test(b.prelude) && b.decls.some((d) => d.prop === 'clear' && d.value === 'both') && b.decls.some((d) => d.prop === 'content'))
        ctx.report(b.line, `"${b.prelude}" is a clearfix; a grid or flex parent (or display: flow-root) needs none.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[82] = (() => { const e = {};
const ID = /#-?[A-Za-z_][\w-]*/

e.default = {
  check(ctx) {
    if (ctx.kind === 'less') return
    for (const b of ctx.css()) {
      if (b.atRule || b.parents.some((p) => /^@(-\w+-)?keyframes/.test(p))) continue
      const sel = b.prelude
        .replace(/\[[^\]]*\]/g, '')
        .replace(/(["']).*?\1/g, '')
        .replace(/#\{[^}]*\}/g, '')
      const m = ID.exec(sel)
      if (m) ctx.report(b.line, `"${b.prelude}" styles by id (${m[0]}); use a class so the rule can be reused and overridden.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[83] = (() => { const e = {};
const UTILITY_SELECTOR = /^\.[\w-]+(\\:[\w-]+)*$|^(html|:root|body)[.[]/
const ALLOWED_PARENT = /^@layer\s+[\w.-]*(util|override|vendor|third)|prefers-reduced-motion|forced-colors|^@media\s+print/i

function selectorList(sel) {
  const out = []
  let depth = 0
  let start = 0
  for (let i = 0; i < sel.length; i++) {
    const c = sel[i]
    if (c === '(' || c === '[') depth++
    else if (c === ')' || c === ']') depth--
    else if (c === ',' && depth === 0) {
      out.push(sel.slice(start, i).trim())
      start = i + 1
    }
  }
  out.push(sel.slice(start).trim())
  return out.filter(Boolean)
}

e.default = {
  check(ctx) {
    for (const b of ctx.css()) {
      const d = b.decls.find((x) => x.important)
      if (!d || b.atRule) continue
      if ([...b.parents, b.prelude].some((p) => ALLOWED_PARENT.test(p))) continue
      if (selectorList(b.prelude).every((s) => UTILITY_SELECTOR.test(s))) continue
      ctx.report(d.line, `${d.prop}: … !important in "${b.prelude}" wins a specificity fight; order the cascade with @layer or a clearer selector instead.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[84] = (() => { const e = {};
const { collectTokens, OFFSET_PROPS, SPACING_PROPS, spacingScale, styleSources, toPx, usableIn } = m[44];
e.default = {
  check(ctx) {
    const sources = styleSources(ctx)
    const tokens = collectTokens(sources)
    if (spacingScale(tokens).size < 3) return
    for (const src of sources) {
      const scale = spacingScale(tokens.filter((t) => usableIn(t, src.kind)))
      if (scale.size < 3) continue
      const steps = [...scale.keys()].sort((a, b) => a - b)
      for (const b of src.blocks)
        for (const d of b.decls) {
          if (!(SPACING_PROPS.test(d.prop) || OFFSET_PROPS.test(d.prop)) || /[($@]/.test(d.value)) continue
          const odd = d.value.split(/\s+/).find((p) => {
            const px = toPx(p)
            return px !== null && Math.abs(px) > 2 && !scale.has(Math.abs(px))
          })
          if (!odd) continue
          const px = Math.abs(toPx(odd))
          const near = steps.reduce((a, s) => (Math.abs(s - px) < Math.abs(a - px) ? s : a), steps[0])
          ctx.report(
            { file: src.file, line: d.line },
            `${d.prop}: ${odd} is not on the spacing scale; use the nearest step ${scale.get(near).ref} (${near}px) or derive it from layout.`
          )
        }
    }
  }
}

return Object.assign(e, {  }) })();
m[85] = (() => { const e = {};
const PROP =
  /^-(webkit|moz|ms|o)-(border(-(top|bottom))?(-(left|right))?-radius|box-shadow|box-sizing|transition(-[a-z-]+)?|transform(-origin|-style)?|animation(-[a-z-]+)?|flex(-[a-z-]+)?|box-flex|box-pack|box-align|align-(items|self|content)|justify-content|order|opacity|background-(size|origin|clip))$/
const VALUE = /-(webkit|moz|ms|o)-((repeating-)?(linear|radial|conic)-gradient|calc)\(|^-(webkit-flex|ms-flexbox|moz-box|webkit-inline-flex)$/

function drop(ctx, d) {
  let [start, end] = [d.start, d.end]
  while (/[ \t]/.test(ctx.text[end] || '')) end++
  if (ctx.text[end] === ';') end++
  while (/[ \t]/.test(ctx.text[start - 1] || '')) start--
  if (ctx.text[start - 1] === '\n') start--
  return { edits: [{ start, end, text: '' }] }
}

e.default = {
  fix: 'edit',
  check(ctx) {
    for (const b of ctx.css()) {
      if (/^-(webkit|moz|ms|o)-keyframes$/.test(b.atRule || '')) ctx.report(b.line, `@${b.atRule} is not needed; write @keyframes.`)
      const clamp = b.decls.some((d) => d.prop === '-webkit-line-clamp')
      for (const d of b.decls) {
        if (d.prop === '-webkit-background-clip' && d.value === 'text') continue
        const plain = d.prop.replace(/^-[a-z]+-/, '')
        if (PROP.test(d.prop))
          ctx.report(
            d.line,
            `${d.prop} is a stale prefix; write ${plain} and let Autoprefixer add what the browserslist needs.`,
            b.decls.some((o) => o.prop === plain) ? drop(ctx, d) : undefined
          )
        else if (VALUE.test(d.value) || (d.prop === 'display' && d.value === '-webkit-box' && !clamp))
          ctx.report(d.line, `${d.prop}: ${d.value} uses a stale prefix; write the standard value.`)
      }
    }
  }
}

return Object.assign(e, {  }) })();
m[86] = (() => { const e = {};
e.default = {
  check(ctx) {
    for (const b of ctx.css()) {
      if (b.atRule !== 'property' || /#\{|\$|@\{/.test(b.prelude) || b.decls.some((d) => /#\{/.test(d.value))) continue
      const name = b.prelude.replace(/^@property\s+/, '')
      const get = (p) => b.decls.find((d) => d.prop === p)
      const missing = ['syntax', 'inherits'].filter((p) => !get(p))
      const syntax = get('syntax')?.value.replace(/["']/g, '').trim()
      if (!get('initial-value') && syntax !== '*') missing.push('initial-value')
      if (missing.length) ctx.report(b.line, `@property ${name} has no ${missing.join(' and no ')}, so the browser ignores the whole rule.`)
      else if (/\bvar\(/.test(get('initial-value')?.value || ''))
        ctx.report(get('initial-value').line, `The initial-value of ${name} cannot use var(), so the browser ignores the whole rule.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[87] = (() => { const e = {};
const { styleSources } = m[44];
const RESPONDS = /prefers-reduced-motion|motion-safe:|motion-reduce:|useReducedMotion|reducedMotion/

e.default = {
  check(ctx) {
    const sources = styleSources(ctx)
    if (sources.some((s) => RESPONDS.test(s.text))) return
    let first = null
    for (const src of sources) {
      for (const b of src.blocks) {
        const d = b.decls.find(
          (x) =>
            ((x.prop === 'animation' || x.prop === 'animation-name') && !/^(none|initial|inherit|unset)$/.test(x.value)) ||
            (x.prop === 'scroll-behavior' && x.value === 'smooth') ||
            x.prop === 'animation-timeline'
        )
        if (d && !b.parents.some((p) => p.startsWith('@keyframes'))) {
          first = { file: src.file, line: d.line, what: `${d.prop}: ${d.value}` }
          break
        }
      }
      if (first) break
    }
    if (!first) return
    for (const f of ctx.files) if (['jsx', 'ts', 'vue', 'svelte', 'astro', 'html', 'angular'].includes(f.kind) && RESPONDS.test(ctx.read(f.path))) return
    ctx.report(
      first,
      `${first.what} runs for everyone; nothing in the project honours prefers-reduced-motion. Wrap motion in @media (prefers-reduced-motion: no-preference) or tone it down under reduce.`
    )
  }
}

return Object.assign(e, {  }) })();
m[88] = (() => { const e = {};
const PROPS = /^(font-size|padding(-[a-z-]+)?|margin(-[a-z-]+)?|gap|row-gap|column-gap|padding-inline|padding-block|margin-inline|margin-block)$/

e.default = {
  check(ctx) {
    if (ctx.helpers['px-to-rem-build'] || ctx.kind === 'css') return
    const name = ctx.helpers['rem-function'].name
    for (const block of ctx.css())
      for (const d of block.decls) {
        if (!PROPS.test(d.prop) || d.value.includes(`${name}(`)) continue
        const px = [...d.value.matchAll(/(?<![\w.(-])(\d*\.?\d+)px\b/g)].map((m) => Number(m[1])).filter((n) => n >= 2)
        if (px.length) ctx.report(d.line, `${d.prop}: ${d.value} uses px; write ${name}(${px[0]}px) like the rest of the project.`)
      }
  }
}

return Object.assign(e, {  }) })();
m[89] = (() => { const e = {};
const CONVERTED = /(?<![\w.-])(?:[\w-]+\.)?(?:[\w]+-)*rem(?:-[\w]+)*\([^()]*\)/gi

e.default = {
  check(ctx) {
    const helpers = ctx.helpers || ctx.profile?.helpers || {}
    if (helpers['rem-function'] || helpers['px-to-rem-build']) return
    for (const b of ctx.css())
      for (const d of b.decls) {
        if (d.prop !== 'font-size') continue
        const m = /(?:^|[\s(,])(\d*\.?\d+)px\b/.exec(ctx.kind === 'css' ? d.value : d.value.replace(CONVERTED, ''))
        if (!m) continue
        const rem = `${Math.round((Number(m[1]) / 16) * 10000) / 10000}rem`
        const fix = /^\d*\.?\d+px$/.test(d.value) ? `write ${rem}` : `write its px parts in rem (${m[1]}px = ${rem})`
        ctx.report(d.line, `font-size: ${d.value} is in px and ignores the reader's text size; ${fix}.`)
      }
  }
}

return Object.assign(e, {  }) })();
m[90] = (() => { const e = {};
const { fullSelector } = m[0];
const isStart = (p) => /^@starting-style\b/.test(p)
const context = (b) =>
  [...b.parents, b.prelude]
    .filter((p) => p.startsWith('@') && !isStart(p))
    .sort()
    .join('|')

e.default = {
  check(ctx) {
    const blocks = ctx.css()
    for (const start of blocks) {
      if (![...start.parents, start.prelude].some(isStart) || !start.decls.length) continue
      const selector = fullSelector(start)
      const where = context(start)
      if (!selector) continue
      for (const d of start.decls) {
        const later = blocks.some(
          (b) =>
            ![...b.parents, b.prelude].some(isStart) &&
            fullSelector(b) === selector &&
            context(b) === where &&
            b.decls.some((x) => x.prop === d.prop && x.line > d.line && !d.important)
        )
        if (!later) continue
        ctx.report(d.line, `The rule for "${selector}" further down sets ${d.prop} again and overrides this starting value; move @starting-style after it.`)
        break
      }
    }
  }
}

return Object.assign(e, {  }) })();
m[91] = (() => { const e = {};
const UNIT = /^(-?\d*\.?\d+)(px|rem|em|%|pt)$/
const SHORTHAND = /\/\s*(\d*\.?\d+(?:px|rem|em|%|pt))\b/

e.default = {
  check(ctx) {
    for (const b of ctx.css()) {
      const size = b.decls.find((d) => d.prop === 'font-size' && /^\d*\.?\d+px$/.test(d.value))
      for (const d of b.decls) {
        const raw = d.prop === 'line-height' ? d.value : d.prop === 'font' ? SHORTHAND.exec(d.value)?.[1] : null
        const m = raw && UNIT.exec(raw)
        if (!m) continue
        let hint = 'a unitless number such as 1.5'
        const px = d.prop === 'font' ? /(\d*\.?\d+)px\s*\//.exec(d.value)?.[1] : size && Number.parseFloat(size.value)
        if (m[2] === 'px' && px) hint = `${Math.round((Number(m[1]) / Number(px)) * 100) / 100} (${m[1]}px ÷ ${px}px)`
        else if (m[2] === 'em') hint = m[1]
        else if (m[2] === '%') hint = String(Number(m[1]) / 100)
        ctx.report(d.line, `line-height ${raw} does not scale with each element's font size; use ${hint}.`)
      }
    }
  }
}

return Object.assign(e, {  }) })();
m[92] = (() => { const e = {};
const { blank, closing } = m[58];
const FIXED = /(?:viewTransitionName|["']?view-transition-name["']?)\s*:\s*(["'`]?)([\w-]+)\1\s*(?=[;,}"']|$)/
const FREE = /^(none|auto|match-element|inherit|initial|unset|revert|revert-layer)$/

function loops(ctx) {
  const out = []
  if (ctx.kind === 'svelte') {
    const open = []
    for (const m of ctx.text.matchAll(/\{#each\b|\{\/each\}/g)) {
      if (m[0] === '{/each}') out.push([open.pop() ?? m.index, m.index])
      else open.push(m.index)
    }
  } else if (ctx.kind !== 'vue') {
    const code = blank(ctx.text)
    for (const m of code.matchAll(/\.(?:map|flatMap)\s*\(/g)) {
      const end = closing(code, m.index + m[0].length - 1)
      if (end !== -1) out.push([m.index, end])
    }
  }
  return out
}

e.default = {
  check(ctx) {
    if (!/view-?transition-?name/i.test(ctx.text)) return
    const ranges = loops(ctx)
    for (const el of ctx.elements()) {
      const style = el.attrs.get('style')
      const m = style && FIXED.exec(style.value)
      if (!m || FREE.test(m[2]) || (style.dynamic && !m[1])) continue
      const repeated = ctx.kind === 'vue' ? [el, ...el.ancestors].some((x) => x.attrs?.has('v-for')) : ranges.some(([a, b]) => el.index > a && el.index < b)
      if (repeated)
        ctx.report(el, `Every item of the list gets view-transition-name "${m[2]}", so the browser skips the transition; build the name from the item's id.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[93] = (() => { const e = {};
const { collectTokens, styleSources } = m[44];
const Z_NAME = /^(z|zindex|z-index|layer|layers|elevation)([-_]|$)/i

e.default = {
  check(ctx) {
    const sources = styleSources(ctx)
    const scale = collectTokens(sources).filter((t) => Z_NAME.test(t.name))
    const names = scale
      .slice(0, 3)
      .map((t) => t.ref)
      .join(', ')
    for (const src of sources)
      for (const b of src.blocks)
        for (const d of b.decls) {
          if (d.prop !== 'z-index' || !/^-?\d+$/.test(d.value)) continue
          const n = Number(d.value)
          const at = { file: src.file, line: d.line }
          if (scale.length && Math.abs(n) >= 10) ctx.report(at, `z-index: ${n} is not from the project's scale; use one of its layers (${names}).`)
          else if (!scale.length && Math.abs(n) >= 100)
            ctx.report(at, `z-index: ${n} is an ad hoc number; define a z-index scale (--z-dropdown, --z-modal, --z-toast) and use it.`)
        }
  }
}

return Object.assign(e, {  }) })();
m[94] = (() => { const e = {};
const { classTokens, staticText } = m[5];
const ONLY_EMOJI = /^(?:\p{Extended_Pictographic}|\p{Emoji_Modifier}|\u200d|\ufe0f|\s)+$/u
const HAS_EMOJI = /\p{Emoji_Presentation}|\p{Extended_Pictographic}\ufe0f/u
const CONTENT = /emoji|reaction/i

e.default = {
  check(ctx) {
    for (const el of ctx.elements()) {
      if (
        el.component ||
        !(el.name === 'button' || (el.name === 'a' && el.attrs.has('href')) || classTokens(el).some((c) => /(?:^|[-_])icons?(?:$|[-_])/.test(c)))
      )
        continue
      const text = staticText(ctx, el)
      if (!text || !ONLY_EMOJI.test(text) || !HAS_EMOJI.test(text)) continue
      const around = [el, el.parent].filter(Boolean).map((e) => `${e.rawName} ${[...e.attrs.values()].map((a) => a.value).join(' ')}`)
      if (around.some((t) => CONTENT.test(t))) continue
      ctx.report(el, `${text} is used as an icon; it looks different on every system and is read out by its Unicode name.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[95] = (() => { const e = {};
const { fullSelector } = m[0];
const RUNNING_TEXT = /^(?:body|p|article|main)$/

e.default = {
  check(ctx) {
    for (const b of ctx.css()) {
      const selectors = fullSelector(b)
        .split(',')
        .map((s) => s.trim())
      const own = selectors.find((s) => RUNNING_TEXT.test(s))
      if (!own) continue
      for (const d of b.decls)
        if (d.prop === 'line-height' && /^\d*\.?\d+$/.test(d.value) && Number(d.value) < 1.4)
          ctx.report(d, `line-height: ${d.value} on ${own} is too tight for running text; use about 1.5.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[96] = (() => { const e = {};
const { withoutComments } = m[5];
e.default = {
  check(ctx) {
    if (/\.(?:stories|story|test|spec|cy)\.|(?:^|\/)(?:__tests__|__mocks__|e2e|cypress)\//.test(ctx.file)) return
    const text = withoutComments(ctx.text, { css: true })
    const at = text.search(/\blorem\s+ipsum\b|\bdolor\s+sit\s+amet\b/i)
    if (at !== -1) ctx.report(ctx.lineOf(at), 'Placeholder text; write the real words, or leave the block out until they exist.')
  }
}

return Object.assign(e, {  }) })();
m[97] = (() => { const e = {};
const { fullSelector } = m[0];
function px(value) {
  const m = /^(\d*\.?\d+)(px|rem|pt)$/.exec(value)
  return m ? Number(m[1]) * { px: 1, rem: 16, pt: 4 / 3 }[m[2]] : null
}

e.default = {
  check(ctx) {
    for (const b of ctx.css()) {
      if ([b.prelude, ...b.parents].some((p) => /^@media[^{]*\bprint\b/.test(p)) || /(?:^|[\s,>])(?:sub|sup|html)\b/.test(fullSelector(b))) continue
      if (b.decls.some((d) => d.prop === 'clip' || d.prop === 'clip-path')) continue
      for (const d of b.decls) {
        const size = d.prop === 'font-size' ? px(d.value) : null
        if (size !== null && size >= 1 && size < 12)
          ctx.report(d, `${d.value} is ${Math.round(size * 10) / 10}px text; the smallest readable step is 12px (0.75rem).`)
      }
    }
  }
}

return Object.assign(e, {  }) })();
m[98] = (() => { const e = {};
const FOLDER = /(?:^|\/)(?:e-?mails?|email-templates|mail-templates|newsletters?)\/(?:.*\/)?[^/]+\.html?$/i
const MARKUP = /<!--\[if (?:[a-z]+ )?mso|xmlns:v=["']urn:schemas-microsoft-com:vml/i
const PACKAGE = /\bfrom\s*['"](?:react-email|@react-email\/[\w-]+|jsx-email)['"]/

const isEmail = (ctx) => (ctx.kind === 'jsx' ? PACKAGE.test(ctx.text) : FOLDER.test(ctx.file) || MARKUP.test(ctx.text))

return Object.assign(e, { isEmail }) })();
m[99] = (() => { const e = {};
const { literal } = m[5];
const { isEmail } = m[98];
const FULL = /^(?:[a-z][a-z0-9+.-]*:|#|\s*$)|\{|<%|%%|\*\||\[\[|\$/i

e.default = {
  check(ctx) {
    if (!isEmail(ctx)) return
    for (const el of ctx.elements()) {
      const name = el.component ? { Img: 'src', Link: 'href', Button: 'href' }[el.rawName] : { img: 'src', a: 'href' }[el.name]
      const value = name ? literal(el.attrs.get(name)) : null
      if (value !== null && !FULL.test(value)) ctx.report(el, 'This address has no https:// part, so it points nowhere in a mail client.')
    }
  }
}

return Object.assign(e, {  }) })();
m[100] = (() => { const e = {};
const { mayHave } = m[5];
const { isEmail } = m[98];
e.default = {
  check(ctx) {
    if (!isEmail(ctx)) return
    const heads = new Set()
    for (const th of ctx.elements(['th', 'caption'])) {
      let p = th.parent
      while (p && p.name !== 'table') p = p.parent
      if (p) heads.add(p)
    }
    for (const el of ctx.elements('table'))
      if (!mayHave(el, 'role') && !heads.has(el)) ctx.report(el, 'This table makes the layout; add role="presentation", or header cells when it holds data.')
  }
}

return Object.assign(e, {  }) })();
m[101] = (() => { const e = {};
const { isEmail } = m[98];
const VALUE = /^(?:inline-)?(?:flex|grid)$|^(?:absolute|fixed|sticky)$/
const INLINE = /(?:^|;)\s*(display|position)\s*:\s*([\w-]+)/gi
const OBJECT = /\b(display|position)\s*:\s*['"]([\w-]+)['"]/g

e.default = {
  check(ctx) {
    if (!isEmail(ctx)) return
    const tell = (at, prop, value) => ctx.report(at, `${prop}: ${value} is dropped by several mail clients; use a table or inline-block.`)
    for (const el of ctx.elements()) {
      const style = el.attrs.get('style')
      if (!style || style.dynamic) continue
      for (const m of style.value.matchAll(INLINE)) if (VALUE.test(m[2].toLowerCase())) tell(el, m[1].toLowerCase(), m[2])
    }
    for (const b of ctx.css())
      if (![...b.parents, b.prelude].some((p) => p.startsWith('@')))
        for (const d of b.decls) if ((d.prop === 'display' || d.prop === 'position') && VALUE.test(d.value)) tell(d.line, d.prop, d.value)
    if (ctx.kind === 'jsx') for (const m of ctx.text.matchAll(OBJECT)) if (VALUE.test(m[2])) tell(ctx.lineOf(m.index), m[1], m[2])
  }
}

return Object.assign(e, {  }) })();
m[102] = (() => { const e = {};
const { inner } = m[5];
const { isEmail } = m[98];
const LIMIT = 16384

e.default = {
  check(ctx) {
    if (!isEmail(ctx)) return
    let sum = 0
    for (const el of ctx.elements('style')) {
      if (!el.ancestors.includes('head')) ctx.report(el, 'Gmail reads <style> only from the head.')
      const before = sum
      sum += (inner(ctx, el) || '').length
      if (sum > LIMIT && before <= LIMIT) ctx.report(el, `The styles are ${sum} characters; Gmail drops this block and the ones after it above ${LIMIT}.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[103] = (() => { const e = {};
const { insertAttr } = m[10];
const { mayHave } = m[5];
const ACTS = ['onclick', 'popovertarget', 'commandfor']

function fixOf(ctx, el) {
  const acts = ACTS.some((a) => el.attrs.has(a))
  if (el.ancestors.includes('form') || el.attrs.has('form'))
    return acts ? { suggest: 'type="button", or type="submit" if it sends the form' } : { edits: [insertAttr(el, { type: 'submit' })] }
  return acts || ctx.kind === 'html'
    ? { edits: [insertAttr(el, { type: 'button' })] }
    : { suggest: 'type="button", or type="submit" if a form around the component uses it' }
}

e.default = {
  fix: 'edit',
  check(ctx) {
    for (const el of ctx.elements('button')) if (!mayHave(el, 'type')) ctx.report(el, '<button> has no type; it submits its form by default.', fixOf(ctx, el))
  }
}

return Object.assign(e, {  }) })();
m[104] = (() => { const e = {};
const { staticValue } = m[5];
const TEXTLIKE = new Set(['text', 'search', 'url', 'tel', 'email', 'password'])
const RANGED = new Set(['number', 'range', 'date', 'month', 'week', 'time', 'datetime-local'])
const ALLOWED = { pattern: TEXTLIKE, minlength: TEXTLIKE, maxlength: TEXTLIKE, min: RANGED, max: RANGED, step: RANGED }

e.default = {
  check(ctx) {
    for (const el of ctx.elements('input')) {
      if (el.spread || el.attrs.get('type')?.dynamic) continue
      const type = (staticValue(el, 'type') || 'text').toLowerCase()
      if (['hidden', 'submit', 'button', 'reset', 'image', 'checkbox', 'radio', 'file', 'color'].includes(type) && !el.attrs.has('pattern')) continue
      for (const [name, types] of Object.entries(ALLOWED))
        if (el.attrs.has(name) && !types.has(type)) {
          ctx.report(
            el,
            `${name} does nothing on type="${type}"; ${name === 'pattern' || name.endsWith('length') ? 'use min, max and step, or a text-like type' : 'use pattern, minlength or maxlength, or a number or date type'}.`
          )
          break
        }
    }
  }
}

return Object.assign(e, {  }) })();
m[105] = (() => { const e = {};
const { childrenOf, inner } = m[5];
e.default = {
  check(ctx) {
    for (const el of ctx.elements('details')) {
      const children = childrenOf(ctx, el)
      if (children[0]?.name === 'summary' || children.some((c) => c.component || c.name === 'slot' || c.name.includes('-'))) continue
      const source = inner(ctx, el)
      if (source === null || el.attrs.has('dangerouslysetinnerhtml')) continue
      if (children.some((c) => c.name === 'summary')) ctx.report(el, 'The <summary> of this <details> is not its first child; move it to the top.')
      else if (!/[{]/.test(source)) ctx.report(el, 'This <details> has no <summary>, so the browser shows its own word for "Details"; add one.')
    }
  }
}

return Object.assign(e, {  }) })();
m[106] = (() => { const e = {};
e.default = {
  fix: 'suggest',
  check(ctx) {
    const html = ctx.elements('html')[0]
    if (html && !ctx.doctype)
      ctx.report(html, 'The document has no <!doctype html> and renders in quirks mode.', {
        suggest: '<!doctype html> as the first line, then look at the page: sizes may change'
      })
  }
}

return Object.assign(e, {  }) })();
m[107] = (() => { const e = {};
const { staticValue } = m[5];
e.default = {
  check(ctx) {
    if (/\{%|<\?(?:php|=)|<%|\{\{/.test(ctx.text)) return
    const seen = new Map()
    for (const el of ctx.elements()) {
      const id = staticValue(el, 'id')?.trim()
      if (!id || el.ancestors.includes('template')) continue
      if (seen.has(id)) ctx.report(el.attrs.get('id'), `id="${id}" is already used on line ${seen.get(id)}; labels and links reach only the first.`)
      else seen.set(id, el.line)
    }
  }
}

return Object.assign(e, {  }) })();
m[108] = (() => { const e = {};
const { classTokens, staticValue } = m[5];
const ICON_FILE =
  /(?:^|\/)(?:icons?|sprites?|svg-icons)\/(?:[^/]+\/)*[^/]+\.(?:svg|png|webp|gif|avif)(?:[?#].*)?$|(?:^|\/)(?:icon|ic)[-_][^/]*\.(?:svg|png|webp|gif|avif)(?:[?#].*)?$/i
const ICON_CLASS = /^(?:icon|fa|bi|ri|mdi|ph|i)-[\w-]+$|^material-(?:icons|symbols)/
const iconName = (src) => (/([^/]+?)\.(?:svg|png|webp|gif|avif)/i.exec(src)?.[1] || 'name').replace(/^(?:icon|ic)[-_]/i, '')

function iconSet(ctx) {
  const all = ctx.elements()
  const comp = all.find((e) => (e.component && /Icon/.test(e.rawName)) || /(?:^|-)icon$/.test(e.name))
  if (comp) return { component: comp.rawName }
  if (ctx.helpers?.['icon-sprite']) return { sprite: true, profile: true }
  if (all.some((e) => e.name === 'use' && /^#/.test(staticValue(e, 'href') || staticValue(e, 'xlink:href') || ''))) return { sprite: true }
  const cls = all.flatMap(classTokens).find((t) => ICON_CLASS.test(t) && !/^i-$/.test(t))
  if (cls) return { classPrefix: /^(material-\w+)/.exec(cls)?.[1] || cls.replace(/^((?:icon|fa|bi|ri|mdi|ph|i)-).*$/, '$1') }
  return null
}

function hint(set, name) {
  if (set.component) return `<${set.component} name="${name}" />`
  if (set.classPrefix) return `class="${set.classPrefix.endsWith('-') ? set.classPrefix + name : `${set.classPrefix}">${name}`}"`
  return `<svg aria-hidden="true"><use href="#icon-${name}"></use></svg>`
}

e.default = {
  check(ctx) {
    if (ctx.helpers?.['icon-classes']) return
    const set = iconSet(ctx)
    if (!set) return
    for (const el of ctx.elements(['img', 'use'])) {
      if (el.spread) continue
      if (el.name === 'img') {
        const src = staticValue(el, 'src')
        if (!src || !ICON_FILE.test(src.trim())) continue
        ctx.report(el, `<img src="${src}"> hard-codes an icon file; use the project's icon set: ${hint(set, iconName(src))}.`)
      } else if (set.component || set.profile) {
        const href = staticValue(el, 'href') ?? staticValue(el, 'xlink:href')
        if (!href || !/\.svg#/i.test(href)) continue
        ctx.report(el, `<use href="${href}"> hard-codes the sprite file; use ${hint(set, href.split('#')[1].replace(/^icon-/, ''))}.`)
      }
    }
  }
}

return Object.assign(e, {  }) })();
m[109] = (() => { const e = {};
const { staticValue } = m[5];
const KINDS = [
  ['email', /^(e-?mail|email-?address|user-?email|contact-?email)$/i, /(^|\s)email$/],
  ['tel', /^(phone|tel|telephone|mobile|phone-?number|mobile-?number)$/i, /(^|\s)tel(-national)?$/],
  ['url', /^(url|website|homepage|web-?site-?url)$/i, /(^|\s)url$/]
]

e.default = {
  check(ctx) {
    for (const el of ctx.elements('input')) {
      if (el.spread || el.attrs.get('type')?.dynamic) continue
      const type = (staticValue(el, 'type') || 'text').toLowerCase()
      if (type !== 'text') continue
      const ac = (staticValue(el, 'autocomplete') || '').toLowerCase()
      const names = [staticValue(el, 'name'), staticValue(el, 'id')].filter(Boolean)
      const hit = KINDS.find(([, re, token]) => token.test(ac) || names.some((n) => re.test(n)))
      if (hit)
        ctx.report(
          el,
          `This field holds ${hit[0] === 'tel' ? 'a phone number' : hit[0] === 'url' ? 'a URL' : 'an email address'}; use type="${hit[0]}" for the right keyboard and validation.`
        )
    }
  }
}

return Object.assign(e, {  }) })();
m[110] = (() => { const e = {};
const { isDocument, literal } = m[5];
const POPOVER = ['show-popover', 'hide-popover', 'toggle-popover']
const DIALOG = ['show-modal', 'close', 'request-close']

e.default = {
  check(ctx) {
    const all = ctx.elements()
    const users = all.filter((el) => !el.component && ['popovertarget', 'commandfor', 'command'].some((a) => el.attrs.has(a)))
    if (!users.length) return
    const ids = new Map()
    let unknownIds = !isDocument(ctx)
    for (const el of all) {
      const a = el.attrs.get('id')
      if (!a) continue
      const id = literal(a)
      if (id === null || /[{}$<%]/.test(id)) unknownIds = true
      else ids.set(id, el)
    }
    for (const el of users) {
      const has = (n) => el.attrs.has(n)
      if (has('popovertarget') && !['button', 'input'].includes(el.name)) {
        ctx.report(el, `popovertarget does nothing on <${el.name}>; use <button type="button">.`)
        continue
      }
      if (has('commandfor') && el.name !== 'button') {
        ctx.report(el, `commandfor does nothing on <${el.name}>; use <button type="button">.`)
        continue
      }
      if (el.name !== 'button' && el.name !== 'input') continue
      const command = literal(el.attrs.get('command'))?.trim().toLowerCase()
      if (!el.spread && has('commandfor') !== has('command')) {
        ctx.report(
          el,
          has('command') ? 'command needs a commandfor with the id of its target.' : 'commandfor needs a command, for example show-modal or toggle-popover.'
        )
        continue
      }
      if (command && !/[{}$<%]/.test(command) && !command.startsWith('--') && ![...POPOVER, ...DIALOG].includes(command)) {
        ctx.report(el, `"${command}" is not a command; use ${[...DIALOG, ...POPOVER].join(', ')} or your own name that starts with "--".`)
        continue
      }
      const name = has('popovertarget') ? 'popovertarget' : 'commandfor'
      const ref = literal(el.attrs.get(name))
      if (!ref || /[{}$<%]/.test(ref)) continue
      const target = ids.get(ref)
      if (!target) {
        if (!unknownIds) ctx.report(el, `${name}="${ref}" points to no element; the id is missing or misspelled.`)
        continue
      }
      if (target.component || target.spread) continue
      if ((name === 'popovertarget' || POPOVER.includes(command)) && !target.attrs.has('popover'))
        ctx.report(el, `#${ref} has no popover attribute, so this button cannot open it.`)
      else if (DIALOG.includes(command) && name === 'commandfor' && target.name !== 'dialog')
        ctx.report(el, `${command} works only on <dialog>, and #${ref} is <${target.name}>.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[111] = (() => { const e = {};
e.default = {
  check(ctx) {
    for (const el of ctx.elements('form'))
      for (let p = el.parent; p && !p.component; p = p.parent)
        if (p.name === 'form') {
          ctx.report(el, `This form is inside the form of line ${p.line}, and the parser drops it; move it out and use the form attribute.`)
          break
        }
  }
}

return Object.assign(e, {  }) })();
m[112] = (() => { const e = {};
const { staticValue } = m[5];
const CODE_WORDS = new Set(['zip', 'zipcode', 'postal', 'postcode', 'card', 'cvc', 'cvv', 'csc', 'otp', 'pin', 'phone', 'tel', 'iban', 'account', 'code'])

const words = (s) =>
  s
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean)

e.default = {
  fix: 'suggest',
  check(ctx) {
    for (const el of ctx.elements('input')) {
      if (el.spread || (staticValue(el, 'type') || '').toLowerCase() !== 'number') continue
      const hint = [staticValue(el, 'name'), staticValue(el, 'id'), staticValue(el, 'autocomplete')].filter(Boolean).join(' ')
      if (words(hint).some((w) => CODE_WORDS.has(w)))
        ctx.report(el, `type="number" drops leading zeros and adds a spinner to a code; use type="text" inputmode="numeric" (with autocomplete and pattern).`, {
          suggest: 'type="text" inputmode="numeric", and read the value as text'
        })
    }
  }
}

return Object.assign(e, {  }) })();
m[113] = (() => { const e = {};
const { attrName, insertAttr } = m[10];
const { staticValue } = m[5];
const NEW = /new|confirm|repeat|again|verify|nowe|powt/i
const CURRENT = /current|old|existing|obecne|stare/i

function fixOf(ctx, el, ac) {
  const hint = ['name', 'id', 'placeholder'].map((a) => staticValue(el, a) || '').join(' ')
  const token = CURRENT.test(hint) ? 'current-password' : NEW.test(hint) ? 'new-password' : null
  const name = attrName(ctx, el, 'autocomplete')
  if (token && !ac && !el.attrs.has('autocomplete')) return { edits: [insertAttr(el, { [name]: token })] }
  return { suggest: `${name}="current-password" to sign in, ${name}="new-password" to sign up or change` }
}

e.default = {
  fix: 'edit',
  check(ctx) {
    for (const el of ctx.elements('input')) {
      if (el.spread || (staticValue(el, 'type') || '').toLowerCase() !== 'password' || el.attrs.get('autocomplete')?.dynamic) continue
      const ac = (staticValue(el, 'autocomplete') || '').toLowerCase().trim()
      if (/(^|\s)(current-password|new-password|one-time-code)$/.test(ac)) continue
      ctx.report(
        el,
        ac === 'off'
          ? 'autocomplete="off" on a password field fights password managers; use current-password (sign-in) or new-password (sign-up, change).'
          : 'The password field has no autocomplete token; add current-password (sign-in) or new-password (sign-up, change).',
        fixOf(ctx, el, ac)
      )
    }
  }
}

return Object.assign(e, {  }) })();
m[114] = (() => { const e = {};
e.default = {
  check(ctx) {
    const all = ctx.elements()
    for (const pic of ctx.elements('picture')) {
      const inside = all.filter((e) => e.index > pic.index && (pic.end === undefined || e.index < pic.end))
      if (inside.some((e) => e.component || e.name === 'slot')) continue
      if (ctx.kind !== 'html' && ctx.text.slice(pic.index, pic.end ?? ctx.text.length).includes('{')) continue
      if (!inside.some((e) => e.name === 'img'))
        ctx.report(pic, '<picture> has no <img>, so nothing renders; end it with an <img> that has src, alt, width and height.')
    }
  }
}

return Object.assign(e, {  }) })();
m[115] = (() => { const e = {};
const { staticValue } = m[5];
e.default = {
  check(ctx) {
    const h = ctx.helpers['icon-classes']
    const folder = (h.sourceDir || 'icons').split('/').pop()
    const re = new RegExp(`(^|/)${folder.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}/([\\w-]+)\\.svg$`, 'i')
    for (const el of ctx.elements('img')) {
      const m = re.exec(staticValue(el, 'src') || '')
      if (m)
        ctx.report(
          el,
          `This icon is an image file; use the generated class ${h.prefix ? `"${h.prefix}${m[2]}"` : 'of the icon build'} with aria-hidden="true".`
        )
    }
  }
}

return Object.assign(e, {  }) })();
m[116] = (() => { const e = {};
const { staticValue } = m[5];
e.default = {
  check(ctx) {
    const options = ctx.elements('option')
    for (const el of ctx.elements('select')) {
      if (el.spread || !el.attrs.has('required') || el.attrs.has('multiple')) continue
      if (Number(staticValue(el, 'size') || 1) > 1) continue
      const first = options.find((o) => o.index > el.index && (el.end === undefined || o.index < el.end))
      if (!first || first.spread) continue
      const value = first.attrs.get('value')
      let text
      if (value) {
        if (value.dynamic) continue
        text = value.value
      } else {
        const open = ctx.text.indexOf('>', first.index)
        const close = ctx.text.indexOf('<', open)
        text = ctx.text.slice(open + 1, close).trim()
        if (/[{}]/.test(text)) continue
      }
      if (text !== '')
        ctx.report(el, 'This required select starts on a real option, so "required" never fails; add a first <option value=""> such as "Choose…".')
    }
  }
}

return Object.assign(e, {  }) })();
m[117] = (() => { const e = {};
const BLOCKS = new Set(
  'address article aside blockquote details dialog div dl fieldset figure footer form h1 h2 h3 h4 h5 h6 header hr main menu nav ol p pre search section table ul'.split(
    ' '
  )
)
const SCOPE = new Set(['button', 'td', 'th', 'caption', 'object', 'template', 'svg', 'math'])

e.default = {
  check(ctx) {
    for (const el of ctx.elements()) {
      if (el.component || !BLOCKS.has(el.name)) continue
      for (let p = el.parent; p && !p.component && !SCOPE.has(p.name); p = p.parent)
        if (p.name === 'p' && p.end) {
          ctx.report(el, `<${el.name}> closes the <p> of line ${p.line}, so the browser builds another tree than the source shows; use a <div> outside.`)
          break
        }
    }
  }
}

return Object.assign(e, {  }) })();
m[118] = (() => { const e = {};
const { literal } = m[5];
const RTL = /^(ar|he|iw|fa|ur|ps|sd|ug|yi|dv|ckb|syr|arc|nqo)(-|$)|-(arab|hebr|thaa|syrc|nkoo)(-|$)/i

e.default = {
  fix: 'suggest',
  check(ctx) {
    for (const el of ctx.elements('html')) {
      if (el.spread || el.attrs.has('dir')) continue
      const lang = literal(el.attrs.get('lang'))
      if (lang && RTL.test(lang.trim()))
        ctx.report(el, `<html lang="${lang}"> is a right-to-left language; add dir="rtl".`, {
          suggest: 'dir="rtl", then look at the page: the layout turns around'
        })
    }
  }
}

return Object.assign(e, {  }) })();
m[119] = (() => { const e = {};
function codeOnly(s) {
  let out = ''
  let i = 0
  const blank = (end) => {
    out += s.slice(i, end).replace(/[^\n]/g, ' ')
    i = end
  }
  const upTo = (token, from, extra) => (s.indexOf(token, from) === -1 ? s.length : s.indexOf(token, from) + extra)
  while (i < s.length) {
    const c = s[i]
    if (c === '/' && s[i + 1] === '/' && s[i - 1] !== ':') blank(upTo('\n', i, 0))
    else if (c === '/' && s[i + 1] === '*') blank(upTo('*/', i + 2, 2))
    else if (s.startsWith('<!--', i)) blank(upTo('-->', i + 4, 3))
    else if (c === '"' || c === "'" || c === '`') {
      let j = i + 1
      while (j < s.length && s[j] !== c && (c === '`' || s[j] !== '\n')) j += s[j] === '\\' ? 2 : 1
      out += s.slice(i, j + 1)
      i = j + 1
    } else out += s[i++]
  }
  return out
}

const RE =
  /\.toLocale(?:Date|Time)?String\(\s*\)|\bnew Intl\.(?:DateTimeFormat|NumberFormat|RelativeTimeFormat|PluralRules|ListFormat|Collator|DisplayNames)\(\s*\)/g

e.default = {
  check(ctx) {
    const code = codeOnly(ctx.text)
    for (const m of code.matchAll(RE)) ctx.report(ctx.lineOf(m.index), `${m[0].replace(/^\./, '')} uses the runtime's default locale; pass the app's locale.`)
  }
}

return Object.assign(e, {  }) })();
m[120] = (() => { const e = {};
function codeOnly(s) {
  let out = ''
  let i = 0
  const blank = (end) => {
    out += s.slice(i, end).replace(/[^\n]/g, ' ')
    i = end
  }
  const upTo = (token, from, extra) => (s.indexOf(token, from) === -1 ? s.length : s.indexOf(token, from) + extra)
  while (i < s.length) {
    const c = s[i]
    if (c === '/' && s[i + 1] === '/' && s[i - 1] !== ':') blank(upTo('\n', i, 0))
    else if (c === '/' && s[i + 1] === '*') blank(upTo('*/', i + 2, 2))
    else if (s.startsWith('<!--', i)) blank(upTo('-->', i + 4, 3))
    else if (c === '"' || c === "'" || c === '`') {
      let j = i + 1
      while (j < s.length && s[j] !== c && (c === '`' || s[j] !== '\n')) j += s[j] === '\\' ? 2 : 1
      out += s.slice(i, j + 1)
      i = j + 1
    } else out += s[i++]
  }
  return out
}

const PATTERNS = [
  [
    /\.get(?:Date|Month|FullYear|Hours|Minutes)\(\)\s*(?:\+\s*1\s*\)?\s*)?\+\s*['"\x60]\s*[/.\-:]\s*['"\x60]/g,
    "A date is assembled by hand; use Intl.DateTimeFormat with the user's locale."
  ],
  [
    /\.toFixed\(\s*\d\s*\)\s*\+\s*['"\x60]\s*(?:zł|€|\$|£|PLN|EUR|USD|GBP|CHF|kr)/g,
    'A price is assembled by hand; use Intl.NumberFormat with style "currency".'
  ],
  [/['"\x60](?:\$|€|£)\s*['"\x60]\s*\+\s*[\w$.()[\]]+\.toFixed\(/g, 'A price is assembled by hand; use Intl.NumberFormat with style "currency".']
]

e.default = {
  check(ctx) {
    const code = codeOnly(ctx.text)
    const seen = new Set()
    for (const [re, message] of PATTERNS)
      for (const m of code.matchAll(re)) {
        const line = ctx.lineOf(m.index)
        if (!seen.has(`${line} ${message}`)) ctx.report(line, message)
        seen.add(`${line} ${message}`)
      }
  }
}

return Object.assign(e, {  }) })();
m[121] = (() => { const e = {};
function codeOnly(s) {
  let out = ''
  let i = 0
  const blank = (end) => {
    out += s.slice(i, end).replace(/[^\n]/g, ' ')
    i = end
  }
  const upTo = (token, from, extra) => (s.indexOf(token, from) === -1 ? s.length : s.indexOf(token, from) + extra)
  while (i < s.length) {
    const c = s[i]
    if (c === '/' && s[i + 1] === '/' && s[i - 1] !== ':') blank(upTo('\n', i, 0))
    else if (c === '/' && s[i + 1] === '*') blank(upTo('*/', i + 2, 2))
    else if (s.startsWith('<!--', i)) blank(upTo('-->', i + 4, 3))
    else if (c === '"' || c === "'" || c === '`') {
      let j = i + 1
      while (j < s.length && s[j] !== c && (c === '`' || s[j] !== '\n')) j += s[j] === '\\' ? 2 : 1
      out += s.slice(i, j + 1)
      i = j + 1
    } else out += s[i++]
  }
  return out
}

const T = String.raw`(?:\$?t|i18n\.t|t\.rich|translate|formatMessage)\(\s*['"\x60][\w.:-]+['"\x60][^()]*\)`
const CONCAT = new RegExp(String.raw`${T}\s*\+|\+\s*${T}|\$\{\s*${T}\s*\}[^\x60]*\$\{`, 'g')

e.default = {
  check(ctx) {
    const code = codeOnly(ctx.text)
    for (const m of code.matchAll(CONCAT))
      ctx.report(ctx.lineOf(m.index), 'A sentence is built from translated pieces; use one message with placeholders, such as t("cart.items", { count }).')
  }
}

return Object.assign(e, {  }) })();
m[122] = (() => { const e = {};
function codeOnly(s) {
  let out = ''
  let i = 0
  const blank = (end) => {
    out += s.slice(i, end).replace(/[^\n]/g, ' ')
    i = end
  }
  const upTo = (token, from, extra) => (s.indexOf(token, from) === -1 ? s.length : s.indexOf(token, from) + extra)
  while (i < s.length) {
    const c = s[i]
    if (c === '/' && s[i + 1] === '/' && s[i - 1] !== ':') blank(upTo('\n', i, 0))
    else if (c === '/' && s[i + 1] === '*') blank(upTo('*/', i + 2, 2))
    else if (s.startsWith('<!--', i)) blank(upTo('-->', i + 4, 3))
    else if (c === '"' || c === "'" || c === '`') {
      let j = i + 1
      while (j < s.length && s[j] !== c && (c === '`' || s[j] !== '\n')) j += s[j] === '\\' ? 2 : 1
      out += s.slice(i, j + 1)
      i = j + 1
    } else out += s[i++]
  }
  return out
}

const PLURAL = /\b([\w$.]*(?:count|length|total|num|qty|quantity|size|amount)\w*)\s*(===?|!==?|>)\s*1\s*\?\s*(?:['"\x60]|\$?t\(|i18n\.t\()/gi

e.default = {
  check(ctx) {
    const code = codeOnly(ctx.text)
    for (const m of code.matchAll(PLURAL))
      ctx.report(ctx.lineOf(m.index), `Plural chosen with ${m[1]} ${m[2]} 1; use the locale's plural rules (ICU plural or Intl.PluralRules).`)
  }
}

return Object.assign(e, {  }) })();
m[123] = (() => { const e = {};
const ASSET = /^\/(?!\/)[^?#\s]*\.(?:avif|webp|png|jpe?g|gif|svg|bmp|mp4|webm|ogv|mp3|ogg|wav|m4a|vtt|woff2?|ttf|otf)(?:[?#]\S*)?$/i
const ICON = /(?:^|\/)(?:icons?|sprites?)\/|(?:^|[/_-])icon[-_.]/i
const ATTRS = { img: ['src', 'srcset'], source: ['src', 'srcset'], video: ['src', 'poster'], audio: ['src'], track: ['src'], image: ['href', 'xlink:href'] }

e.default = {
  check(ctx) {
    for (const el of ctx.elements(Object.keys(ATTRS))) {
      for (const name of ATTRS[el.name]) {
        const a = el.attrs.get(name)
        if (!a || a.dynamic) continue
        const first = a.value.trim().split(/\s+/)[0]
        if (!ASSET.test(first) || ICON.test(first)) continue
        ctx.report(a.line, `${name}="${first}" is a hard-coded root path; import the file or build the URL with the base-path helper.`)
        break
      }
    }
  }
}

return Object.assign(e, {  }) })();
m[124] = (() => { const e = {};
const { findInCode } = m[58];
e.default = {
  check(ctx) {
    for (const f of findInCode(ctx, /(?<![\w$.])document\s*\.\s*write(?:ln)?\s*\(/g))
      ctx.report(ctx.lineOf(f.index), 'document.write blocks parsing; create elements or append a script instead.')
  }
}

return Object.assign(e, {  }) })();
m[125] = (() => { const e = {};
const { findInCode } = m[58];
e.default = {
  check(ctx) {
    for (const f of findInCode(ctx, /\bnavigator\s*\.\s*userAgent\b(?!Data)/g))
      ctx.report(ctx.lineOf(f.index), 'Detect the feature (in, CSS.supports, matchMedia) instead of reading navigator.userAgent.')
  }
}

return Object.assign(e, {  }) })();
m[126] = (() => { const e = {};
const { closing, findInCode } = m[58];
const BODY = '(?:json|text|blob|arrayBuffer|formData)'
const WINDOW = 1500

e.default = {
  check(ctx) {
    for (const f of findInCode(ctx, /(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*await\s+fetch\s*\(/g)) {
      const name = f.match[1]
      const rest = f.code.slice(f.match.index + f.match[0].length, f.match.index + f.match[0].length + WINDOW)
      const read = new RegExp(`(?<![\\w$.])${name}\\s*\\.\\s*${BODY}\\s*\\(`).exec(rest)
      if (!read) continue
      const checked = new RegExp(`(?<![\\w$.])${name}\\s*\\.\\s*(?:ok|status)\\b|[(,]\\s*${name}\\s*[,)]|return\\s+${name}\\s*(?:[;}]|$)`, 'm').test(rest)
      if (!checked) ctx.report(ctx.lineOf(f.index), `Check ${name}.ok before ${name}.${/\.\s*(\w+)/.exec(read[0])[1]}(); fetch resolves on 404 and 500.`)
    }
    for (const f of findInCode(ctx, /\(\s*await\s+fetch\s*\(/g)) {
      const end = closing(f.code, f.match.index)
      if (end > 0 && new RegExp(`^\\s*\\.\\s*${BODY}\\s*\\(`).test(f.code.slice(end, end + 40)))
        ctx.report(ctx.lineOf(f.index), 'The body is read without checking response.ok; fetch resolves on 404 and 500.')
    }
    for (const f of findInCode(ctx, /(?<![\w$.])fetch\s*\(/g)) {
      const end = closing(f.code, f.match.index + f.match[0].length - 1)
      if (end < 0) continue
      const then = new RegExp(`^\\s*\\.\\s*then\\s*\\(\\s*(?:\\(\\s*([\\w$]+)\\s*\\)|([\\w$]+))\\s*=>\\s*([\\w$]+)\\s*\\.\\s*${BODY}\\s*\\(`).exec(
        f.code.slice(end, end + 120)
      )
      if (then && (then[1] || then[2]) === then[3])
        ctx.report(ctx.lineOf(f.index), 'The body is read without checking response.ok; fetch resolves on 404 and 500.')
    }
  }
}

return Object.assign(e, {  }) })();
m[127] = (() => { const e = {};
const { closing, findInCode } = m[58];
const AWARE = /prefers-reduced-motion|reduced-?motion|motionReduced|prefersReduced/i

e.default = {
  check(ctx) {
    if (AWARE.test(ctx.text)) return
    for (const { match, index, code, raw } of findInCode(ctx, /\.\s*(scrollTo|scrollBy|scroll|scrollIntoView|animate)\s*\(/g)) {
      const end = closing(code, match.index + match[0].length - 1)
      if (end === -1) continue
      const args = raw.slice(match.index + match[0].length, end - 1)
      if (match[1] === 'animate') {
        if (/^\s*[[{]/.test(args) && /\b(?:transform|translate|scale|rotate|left|top|offsetDistance)\b/.test(args))
          ctx.report(ctx.lineOf(index), 'This animation moves something and never checks prefers-reduced-motion.')
      } else if (/behavior\s*:\s*["'`]smooth["'`]/.test(args))
        ctx.report(ctx.lineOf(index), `${match[1]}() scrolls smoothly for everyone; use "auto" when prefers-reduced-motion is reduce.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[128] = (() => { const e = {};
const { findInCode } = m[58];
const hasComment = (raw, from, to) => /\/\/|\/\*/.test(raw.slice(from, to))

e.default = {
  check(ctx) {
    for (const f of findInCode(ctx, /\bcatch\s*(?:\([^()]*\))?\s*\{(\s*)\}/g)) {
      const open = f.match.index + f.match[0].lastIndexOf('{')
      if (!hasComment(f.raw, open, open + f.match[1].length + 2))
        ctx.report(ctx.lineOf(f.index), 'This catch block ignores the error; handle, report or rethrow it.')
    }
    for (const f of findInCode(ctx, /\.\s*catch\s*\(\s*(?:\(\s*[\w$]*\s*\)|[\w$]+)\s*=>\s*\{(\s*)\}\s*\)/g)) {
      const open = f.match.index + f.match[0].lastIndexOf('{')
      if (!hasComment(f.raw, open, open + f.match[1].length + 2))
        ctx.report(ctx.lineOf(f.index), 'This .catch() ignores the error; handle, report or rethrow it.')
    }
  }
}

return Object.assign(e, {  }) })();
m[129] = (() => { const e = {};
const { findInCode } = m[58];
const PATTERNS = [
  [/(?<![\w$.])(?:(?:window|globalThis|self)\s*\.\s*)?eval\s*\(/g, 'eval() runs a string as code; pass data, not code.'],
  [/(?<![\w$.])new\s+Function\s*\(/g, 'new Function() runs a string as code; write a normal function.'],
  [/(?<![\w$.])(?:(?:window|globalThis|self)\s*\.\s*)?(setTimeout|setInterval)\s*\(\s*["'`]/g, 'Pass a function to the timer, not a string of code.']
]

e.default = {
  check(ctx) {
    for (const [re, message] of PATTERNS) for (const f of findInCode(ctx, re)) ctx.report(ctx.lineOf(f.index), message)
  }
}

return Object.assign(e, {  }) })();
m[130] = (() => { const e = {};
e.default = {
  check(ctx) {
    for (const el of ctx.elements()) {
      if (el.component) continue
      for (const a of el.attrs.values()) {
        if (a.dynamic || !/^on[a-z]+$/.test(a.name) || !/^on/i.test(a.raw) || !a.value.trim()) continue
        ctx.report(a.line, `<${el.name} ${a.raw}="..."> is inline script; attach the handler with addEventListener in a module.`)
      }
    }
  }
}

return Object.assign(e, {  }) })();
m[131] = (() => { const e = {};
const { findInCode } = m[58];
const INSTEAD = { alert: 'a status message on the page', confirm: 'a <dialog> with named buttons', prompt: 'a form in a <dialog>' }

e.default = {
  check(ctx) {
    for (const { match, index, code } of findInCode(ctx, /(?<![\w$.])(?:(?:window|globalThis|self)\s*\.\s*)?(alert|confirm|prompt)\s*\(/g)) {
      const name = match[1]
      const own = new RegExp(`(?:\\b(?:function|const|let|var|import)\\s+|[{,(]\\s*)${name}\\b(?!\\s*\\()|\\bfunction\\s+${name}\\b`)
      if (match[0].startsWith(name) && own.test(code)) continue
      if (
        /(?:function|async|get|set)\s+$/.test(code.slice(0, match.index)) ||
        /^[^()]*(?:\([^()]*\)[^()]*)*\)\s*\{/.test(code.slice(match.index + match[0].length))
      )
        continue
      ctx.report(ctx.lineOf(index), `${name}() blocks the page and cannot be styled or translated; use ${INSTEAD[name]}.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[132] = (() => { const e = {};
const { findInCode } = m[58];
e.default = {
  check(ctx) {
    for (const f of findInCode(ctx, /(?<![\w$.])var\s+[A-Za-z_$[{]/g)) ctx.report(ctx.lineOf(f.index), 'Use const (or let when reassigned) instead of var.')
  }
}

return Object.assign(e, {  }) })();
m[133] = (() => { const e = {};
const { closing, findInRaw, splitArgs } = m[58];
const ROOTS = /(?:^|[^\w$.])(?:window|document|self|globalThis|document\s*\.\s*(?:body|documentElement))\s*$/

function handlerBody(raw, code, name) {
  const decl = new RegExp(`(?:function\\s+${name}\\s*\\(|(?:const|let|var)\\s+${name}\\s*=)`).exec(code)
  if (!decl) return null
  const open = code.indexOf('{', decl.index)
  if (open < 0) return null
  const end = closing(code, open)
  return end > 0 ? raw.slice(decl.index, end) : null
}

e.default = {
  check(ctx) {
    for (const f of findInRaw(ctx, /\.\s*addEventListener\s*\(\s*(["'])(touchstart|touchmove|wheel|mousewheel)\1/g)) {
      if (ROOTS.test(f.code.slice(Math.max(0, f.at - 40), f.at))) continue
      const open = f.code.indexOf('(', f.at)
      const end = closing(f.code, open)
      if (end < 0) continue
      const args = splitArgs(f.code, open, end)
      if (args.length !== 2) continue
      const handler = f.raw.slice(args[1].start, args[1].end).trim()
      const body = /^[\w$]+$/.test(handler) ? handlerBody(f.raw, f.code, handler) : handler
      if (body === null || /preventDefault/.test(body)) continue
      ctx.report(ctx.lineOf(f.index), `Add { passive: true } to this ${f.match[2]} listener; it never calls preventDefault().`)
    }
  }
}

return Object.assign(e, {  }) })();
m[134] = (() => { const e = {};
const { findInCode } = m[58];
e.default = {
  check(ctx) {
    for (const f of findInCode(ctx, /(?<![=!<>])(==|!=)(?!=)/g)) {
      const after = f.code.slice(f.match.index + 2, f.match.index + 12)
      const before = f.code.slice(Math.max(0, f.match.index - 8), f.match.index)
      if (/^\s*null\b/.test(after) || /\bnull\s*$/.test(before)) continue
      ctx.report(ctx.lineOf(f.index), `Use ${f.match[1]}= instead of ${f.match[1]}; loose equality converts types first.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[135] = (() => { const e = {};
const { findInCode } = m[58];
e.default = {
  check(ctx) {
    for (const f of findInCode(ctx, /(?<![\w$.])throw\s+(["'`{]|-?\d)/g))
      ctx.report(ctx.lineOf(f.index), 'Throw an Error object (new Error(message, { cause })), not a literal.')
    for (const f of findInCode(ctx, /\bPromise\s*\.\s*reject\s*\(\s*(["'`{]|-?\d)/g))
      ctx.report(ctx.lineOf(f.index), 'Reject with an Error object, not a literal.')
  }
}

return Object.assign(e, {  }) })();
m[136] = (() => { const e = {};
const { findInCode } = m[58];
e.default = {
  check(ctx) {
    if (/["']startViewTransition["']\s+in\b|startViewTransition\s*\?\.|startViewTransition\s*(?![\w(\s])/.test(ctx.text)) return
    for (const { index } of findInCode(ctx, /\bdocument\s*\.\s*startViewTransition\s*\(/g))
      ctx.report(ctx.lineOf(index), 'This throws in browsers without view transitions; check document.startViewTransition and run the update without it.')
  }
}

return Object.assign(e, {  }) })();
m[137] = (() => { const e = {};
e.default = {
  check(ctx) {
    for (const el of ctx.elements()) {
      const scaling = el.attrs.get('allowfontscaling')
      if (el.component && scaling?.dynamic && scaling.value.trim() === 'false')
        ctx.report(el, 'allowFontScaling={false} ignores the text size a person chose; limit it with maxFontSizeMultiplier if you must.')
    }
  }
}

return Object.assign(e, {  }) })();
m[138] = (() => { const e = {};
const { inner, insideOf, mayHave } = m[5];
const PRESSABLE = /^(?:Pressable|Touchable(?:Opacity|Highlight|WithoutFeedback|NativeFeedback))$/
const PICTURE =
  /(?:Icon|Image|Svg|Logo|Avatar)$|^(?:Icon|View|Animated\.View|Ionicons|Feather|Entypo|AntDesign|FontAwesome\d?|Material(?:Community)?Icons|SymbolView|Path|Circle|Rect|G)$/
const NAMES = ['accessibilitylabel', 'aria-label', 'accessibilitylabelledby', 'aria-labelledby']

e.default = {
  check(ctx) {
    const all = ctx.elements()
    for (const el of all) {
      if (!el.component || !PRESSABLE.test(el.rawName) || NAMES.some((n) => mayHave(el, n))) continue
      const source = inner(ctx, el)
      if (!source || /\{/.test(source.replace(/=\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\}/g, ''))) continue
      const parts = all.filter((e) => insideOf(e, el))
      if (!parts.length || parts.some((e) => !PICTURE.test(e.rawName) || [...NAMES, 'alt'].some((n) => mayHave(e, n)))) continue
      ctx.report(el, `This <${el.rawName}> shows only a picture; add accessibilityLabel with the action.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[139] = (() => { const e = {};
const { mayHave } = m[5];
const PRESSABLE = /^(?:Pressable|Touchable(?:Opacity|Highlight|WithoutFeedback|NativeFeedback))$/

e.default = {
  check(ctx) {
    for (const el of ctx.elements()) {
      if (!el.component || !PRESSABLE.test(el.rawName) || !el.attrs.has('onpress')) continue
      if (['role', 'accessibilityrole', 'aria-hidden'].some((n) => mayHave(el, n)) || el.attrs.get('accessible')?.value === 'false') continue
      ctx.report(el, `This <${el.rawName}> has no role; add role="button", or "link" when it navigates.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[140] = (() => { const e = {};
const IMPORT = /\bimport\s*\{([^{}]*)\}\s*from\s*['"]react-native['"]/g

e.default = {
  check(ctx) {
    for (const m of ctx.text.matchAll(IMPORT))
      if (/\bSafeAreaView\b/.test(m[1]))
        ctx.report(
          ctx.lineOf(m.index + m[0].indexOf('SafeAreaView')),
          'SafeAreaView of react-native is deprecated; import it from react-native-safe-area-context.'
        )
  }
}

return Object.assign(e, {  }) })();
m[141] = (() => { const e = {};
const { childrenOf, inner } = m[5];
const BOX = /^(?:View|SafeAreaView|ScrollView|KeyboardAvoidingView)$/

const withoutBraces = (text) => {
  let depth = 0
  let out = ''
  for (const c of text) {
    if (c === '{') depth++
    if (depth === 0) out += c
    if (c === '}') depth = Math.max(0, depth - 1)
  }
  return out
}

e.default = {
  check(ctx) {
    if (!/['"]react-native['"]/.test(ctx.text)) return
    for (const el of ctx.elements()) {
      if (!el.component || !BOX.test(el.rawName)) continue
      let rest = inner(ctx, el)
      if (!rest) continue
      for (const c of childrenOf(ctx, el).reverse()) {
        if (c.index < el.contentStart) continue
        const end = (c.end ?? ctx.text.indexOf('/>', c.index) + 2) - el.contentStart
        rest = rest.slice(0, c.index - el.contentStart) + rest.slice(end)
      }
      const words = withoutBraces(rest).trim()
      if (words && !/[<>]/.test(words)) ctx.report(el, `<${el.rawName}> holds text directly; wrap it in <Text>.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[142] = (() => { const e = {};
const { inner, mayHave } = m[5];
e.default = {
  check(ctx) {
    for (const el of ctx.elements()) {
      if (!el.component || !/^(?:Animated\.)?ScrollView$/.test(el.rawName) || mayHave(el, 'horizontal')) continue
      if (/[\w)]\??\.map\(/.test(inner(ctx, el) || '')) ctx.report(el, 'This ScrollView renders the whole list at once; use FlatList.')
    }
  }
}

return Object.assign(e, {  }) })();
m[143] = (() => { const e = {};
const { closing, findInCode } = m[58];
const ROUTE_PATH = /(?:^|\/)app\/(?:.*\/)?(?:page|layout|default|template)\.[jt]sx?$/
const ROUTE_NAME = /export\s+default\s+(?:async\s+)?function\s+(?:Page|Layout|RootLayout)\s*\(|export\s+(?:async\s+)?function\s+generateMetadata\s*\(/
const SYNC_PARAMS = new Set(['generateImageMetadata', 'generateStaticParams', 'generateSitemaps'])
const FN = /(?:function\s+([\w$]+)\s*|(?:const|let)\s+([\w$]+)\s*(?::[^=]+)?=\s*(?:async\s*)?)\(/g

e.default = {
  check(ctx) {
    if (/(?:^|\/)pages\//.test(ctx.file) || /\bget(?:Static|ServerSide)(?:Props|Paths)\b/.test(ctx.text)) return
    if (!ROUTE_PATH.test(ctx.file) && !ROUTE_NAME.test(ctx.text)) return
    for (const f of findInCode(ctx, FN)) {
      const name = f.match[1] || f.match[2]
      if (SYNC_PARAMS.has(name)) continue
      const open = f.match.index + f.match[0].length - 1
      const close = closing(f.code, open)
      if (close < 0) continue
      const head = f.code.slice(open, close)
      const props = /^\(\s*([\w$]+)\s*[:,)]/.exec(head)?.[1]
      const names = ['params', 'searchParams'].filter((p) => new RegExp(`\\b${p}\\b`).test(head))
      if (!names.length && !props) continue
      const brace = f.code.indexOf('{', close)
      const arrow = f.code.indexOf('=>', close)
      if (brace < 0 || (arrow >= 0 && arrow < brace && !/^\s*\{/.test(f.code.slice(arrow + 2)))) continue
      const end = closing(f.code, brace)
      if (end < 0) continue
      const body = f.code.slice(brace, end)
      const patterns = []
      for (const p of names) {
        if (new RegExp(`(?:const|let)\\s+${p}\\b`).test(body)) continue
        patterns.push(`(?<![\\w$.])${p}\\s*\\.\\s*(?!then\\b|catch\\b)[A-Za-z_$]`, `\\}\\s*=\\s*${p}\\b(?!\\s*\\.)`)
      }
      if (props)
        patterns.push(
          `(?<![\\w$.])${props}\\s*\\.\\s*(?:params|searchParams)\\s*\\.\\s*(?!then\\b)[A-Za-z_$]`,
          `\\}\\s*=\\s*${props}\\s*\\.\\s*(?:params|searchParams)\\b(?!\\s*\\.)`
        )
      if (!patterns.length) continue
      const hit = new RegExp(patterns.join('|')).exec(body)
      if (hit)
        ctx.report(ctx.lineOf(f.offset + brace + hit.index), `${name} reads params or searchParams synchronously; await them (or use() in a Client Component).`)
    }
  }
}

return Object.assign(e, {  }) })();
m[144] = (() => { const e = {};
e.default = {
  check(ctx) {
    const m = /import\s+([\w$]+)\s*(?:,\s*\{[^}]*\})?\s*from\s*["']next\/image["']/.exec(ctx.text)
    if (!m) return
    for (const el of ctx.elements()) {
      if (el.rawName !== m[1] || el.spread) continue
      const fill = el.attrs.get('fill')
      if (!fill || (fill.dynamic && fill.value.trim() === 'false') || el.attrs.has('sizes')) continue
      ctx.report(el, `<${m[1]} fill> has no sizes; the browser assumes 100vw and downloads a larger file than the slot needs.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[145] = (() => { const e = {};
const { findInCode } = m[58];
const DIRECTIVE = /^(?:\s|\/\/[^\n]*\n|\/\*[\s\S]*?\*\/)*(["'])use client\1/

e.default = {
  check(ctx) {
    if (!DIRECTIVE.test(ctx.text)) return
    const re = /\basync\s+function\s+([A-Z][\w$]*)\s*\(|(?:const|let)\s+([A-Z][\w$]*)\s*(?::[^=]+)?=\s*async\b/g
    for (const f of findInCode(ctx, re))
      ctx.report(
        ctx.lineOf(f.index),
        `${f.match[1] || f.match[2]} is an async Client Component; await in a Server Component and pass props, or read a promise with use().`
      )
  }
}

return Object.assign(e, {  }) })();
m[146] = (() => { const e = {};
const { findInCode } = m[58];
e.default = {
  check(ctx) {
    for (const f of findInCode(ctx, /\bNEXT_PUBLIC_\w*?(?:SECRET|PRIVATE|PASSWORD|PASSWD|SERVICE_ROLE)\w*/g))
      ctx.report(ctx.lineOf(f.index), `${f.match[0]} is inlined into the browser bundle; drop the NEXT_PUBLIC_ prefix and read it on the server.`)
  }
}

return Object.assign(e, {  }) })();
m[147] = (() => { const e = {};
const { closing, findInCode } = m[58];
const NAMES = ['redirect', 'permanentRedirect', 'notFound', 'forbidden', 'unauthorized']

function imported(text) {
  const out = new Set()
  const re = /import\s*\{([^}]*)\}\s*from\s*["']next\/navigation["']/g
  for (const m of text.matchAll(re))
    for (const part of m[1].split(',')) {
      const [orig, local] = part.trim().split(/\s+as\s+/)
      if (NAMES.includes(orig)) out.add((local || orig).trim())
    }
  return out
}

e.default = {
  check(ctx) {
    const names = imported(ctx.text)
    if (!names.size) return
    const call = new RegExp(`(?<![\\w$.])(${[...names].join('|')})\\s*\\(`, 'g')
    for (const f of findInCode(ctx, /\btry\s*\{/g)) {
      const open = f.match.index + f.match[0].length - 1
      const end = closing(f.code, open)
      if (end < 0) continue
      const after = /^\s*catch\s*(?:\([^)]*\))?\s*\{/.exec(f.code.slice(end))
      if (!after) continue
      const cOpen = end + after[0].length - 1
      const cEnd = closing(f.code, cOpen)
      const handler = f.code.slice(cOpen, cEnd < 0 ? undefined : cEnd)
      if (/\bunstable_rethrow\s*\(|\bisRedirectError\b|\bisNotFoundError\b|\bthrow\b/.test(handler)) continue
      const block = f.code.slice(open, end)
      call.lastIndex = 0
      for (const m of block.matchAll(call))
        ctx.report(ctx.lineOf(f.offset + open + m.index), `${m[1]}() inside try is caught by the catch below; call it after the try/catch.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[148] = (() => { const e = {};
const DIRECTIVE = /^(?:\s|\/\/[^\n]*\n|\/\*[\s\S]*?\*\/)*(["'])use client\1/
const ROUTE_PATH = /(?:^|\/)app\/(?:.*\/)?(?:page|layout)\.[jt]sx?$/
const ROUTE_NAME = /export\s+default\s+(?:async\s+)?function\s+(?:Page|Layout|RootLayout)\s*\(/

e.default = {
  check(ctx) {
    const m = DIRECTIVE.exec(ctx.text)
    if (!m) return
    if (/(?:^|\/)pages\//.test(ctx.file)) return
    if (!ROUTE_PATH.test(ctx.file) && !ROUTE_NAME.test(ctx.text)) return
    ctx.report(
      ctx.lineOf(m.index + m[0].length - 1),
      "'use client' on a page or layout ships the whole route to the browser; move it to the interactive child component."
    )
  }
}

return Object.assign(e, {  }) })();
m[149] = (() => { const e = {};
const GOOGLE = /^https?:\/\/fonts\.googleapis\.com\//i
const IMPORT = /@import\s+(?:url\(\s*)?["']?https?:\/\/fonts\.googleapis\.com\//gi

e.default = {
  check(ctx) {
    if (['css', 'scss'].includes(ctx.kind)) {
      IMPORT.lastIndex = 0
      for (const m of ctx.text.matchAll(IMPORT))
        ctx.report(ctx.lineOf(m.index), 'Load this font with next/font/google instead of @import from fonts.googleapis.com.')
      return
    }
    for (const el of ctx.elements('link')) {
      const href = el.attrs.get('href')
      if (!href || href.dynamic || !GOOGLE.test(href.value)) continue
      if (/preconnect|dns-prefetch/i.test(el.attrs.get('rel')?.value || '')) continue
      ctx.report(el, 'Load this font with next/font/google instead of a <link> to fonts.googleapis.com.')
    }
  }
}

return Object.assign(e, {  }) })();
m[150] = (() => { const e = {};
const GENERATED = /(?:^|\/)(?:opengraph-image|twitter-image|icon|apple-icon)[^/]*\.[jt]sx?$/

e.default = {
  check(ctx) {
    if (GENERATED.test(ctx.file) || /\bImageResponse\b/.test(ctx.text)) return
    for (const el of ctx.elements('img')) {
      if (el.ancestors.includes('picture')) continue
      ctx.report(el, 'Use <Image> from next/image instead of <img>; it serves resized AVIF/WebP and reserves the space.')
    }
  }
}

return Object.assign(e, {  }) })();
m[151] = (() => { const e = {};
const { scriptBlocks } = m[58];
function blocks(ctx) {
  return scriptBlocks(ctx).map((b) => {
    let setup = false
    if (ctx.kind === 'vue') {
      const tag = ctx.text.slice(ctx.text.lastIndexOf('<script', b.offset), b.offset)
      setup = /\bsetup\b/.test(tag)
    }
    return { ...b, setup }
  })
}

function depthAt(code, index) {
  let depth = 0
  for (let i = 0; i < index; i++) {
    const c = code[i]
    if (c === '{' || c === '(' || c === '[') depth++
    else if (c === '}' || c === ')' || c === ']') depth--
  }
  return depth
}

function runsAtTopLevel(code, index) {
  const opens = []
  for (let i = 0; i < index; i++) {
    const c = code[i]
    if (c === '{' || c === '(' || c === '[') opens.push(i)
    else if (c === '}' || c === ')' || c === ']') opens.pop()
  }
  for (const at of opens) {
    if (code[at] === '{') return false
    if (/=>|\bfunction\b/.test(code.slice(at, index))) return false
  }
  return true
}

const TRANSPARENT = new Set(['if', 'for', 'while', 'switch', 'catch', 'with', 'else', 'try', 'finally', 'do'])

function enclosingFunction(code, index) {
  const opens = []
  for (let i = 0; i < index; i++) {
    const c = code[i]
    if (c === '{' || c === '(' || c === '[') opens.push(i)
    else if (c === '}' || c === ')' || c === ']') opens.pop()
  }
  for (let k = opens.length - 1; k >= 0; k--) {
    const at = opens[k]
    if (code[at] !== '{') continue
    const before = code.slice(Math.max(0, at - 200), at)
    if (/(?:\b(?:else|try|finally|do)|=>\s*)\s*$/.test(before) && !/=>\s*$/.test(before)) continue
    const head = /(?:function\s*\*?\s*([\w$]+)\s*\([^()]*\)|([\w$]+)\s*(?::[^=\n;{}()]+)?=\s*(?:async\s+)?(?:function\s*\*?\s*)?(?:\([^()]*\)|[\w$]+)\s*(?:=>)?|(?:async\s+)?([\w$]+)\s*\([^()]*\))\s*(?::\s*[^{}]+)?$/.exec(before)
    if (!head) return null
    const name = head[1] || head[2] || head[3]
    if (TRANSPARENT.has(name)) continue
    return { name }
  }
  return null
}

return Object.assign(e, { blocks, depthAt, runsAtTopLevel, enclosingFunction }) })();
m[152] = (() => { const e = {};
const { blank, closing, scriptBlocks, splitArgs } = m[58];
const { enclosingFunction } = m[151];
e.default = {
  check(ctx) {
    for (const b of scriptBlocks(ctx)) {
      const code = blank(b.text)
      const re = /(?<![\w$.])(useAsyncData|useLazyAsyncData)\s*(?:<[^>\n]*>)?\s*\(\s*(?:async\s+)?(?:function\b|\([^()]*\)\s*=>|[\w$]+\s*=>)/g
      for (const m of code.matchAll(re)) {
        const fn = enclosingFunction(code, m.index)
        if (!fn || !/^use[A-Z0-9_]/.test(fn.name)) continue
        const open = code.indexOf('(', m.index + m[1].length)
        const end = closing(code, open)
        const args = end > 0 ? splitArgs(code, open, end) : []
        if (args.length > 1 && /^\s*(?:async\s+)?(?:function\b|\([^()]*\)\s*=>|[\w$]+\s*=>)/.test(code.slice(args[1].start, args[1].end))) continue
        ctx.report(
          ctx.lineOf(b.offset + m.index),
          `${m[1]} in ${fn.name}() has no key; every caller would share one cache entry. Pass a key built from the inputs.`
        )
      }
    }
  }
}

return Object.assign(e, {  }) })();
m[153] = (() => { const e = {};
const { blank, scriptBlocks } = m[58];
const { enclosingFunction } = m[151];
e.default = {
  check(ctx) {
    for (const b of scriptBlocks(ctx)) {
      const code = blank(b.text)
      const re = /(?<![\w$.])(useFetch|useLazyFetch|useAsyncData|useLazyAsyncData)\s*(?:<[^>\n]*>)?\s*\(/g
      for (const m of code.matchAll(re)) {
        const fn = enclosingFunction(code, m.index)
        if (!fn || /^use[A-Z0-9_]/.test(fn.name) || fn.name === 'setup' || /^define[A-Z]/.test(fn.name)) continue
        ctx.report(ctx.lineOf(b.offset + m.index), `${m[1]} inside ${fn.name}(); call it in setup or a composable, and use $fetch in handlers.`)
      }
    }
  }
}

return Object.assign(e, {  }) })();
m[154] = (() => { const e = {};
const { blank } = m[58];
const { blocks, runsAtTopLevel } = m[151];
e.default = {
  check(ctx) {
    for (const b of blocks(ctx)) {
      if (!b.setup) continue
      const code = blank(b.text)
      const re = /(?<![\w$.])\$fetch\s*(?:<[^>\n]*>)?\s*\(/g
      for (const m of code.matchAll(re))
        if (runsAtTopLevel(code, m.index))
          ctx.report(
            ctx.lineOf(b.offset + m.index),
            '$fetch at the top of script setup runs on the server and again in the browser; use useFetch or useAsyncData.'
          )
    }
  }
}

return Object.assign(e, {  }) })();
m[155] = (() => { const e = {};
const { blank } = m[58];
const { blocks, runsAtTopLevel } = m[151];
const GUARD = /import\.meta\.(?:client|browser)|process\.(?:client|browser)|typeof\s+(?:window|document|localStorage|navigator)/

e.default = {
  check(ctx) {
    if (/\.client\.vue$/i.test(ctx.file)) return
    for (const b of blocks(ctx)) {
      if (!b.setup) continue
      const code = blank(b.text)
      const lines = b.text.split('\n')
      const re = /(?<![\w$.])(window|document|localStorage|sessionStorage|navigator)(?![\w$])(?!\s*:)/g
      for (const m of code.matchAll(re)) {
        if (!runsAtTopLevel(code, m.index)) continue
        const line = ctx.lineOf(b.offset + m.index)
        const local = code.slice(0, m.index).split('\n').length - 1
        if (GUARD.test(lines[local] || '')) continue
        ctx.report(line, `${m[1]} does not exist on the server; read it in onMounted, behind import.meta.client, or with useCookie.`)
      }
    }
  }
}

return Object.assign(e, {  }) })();
m[156] = (() => { const e = {};
const { blank } = m[58];
const { blocks, depthAt } = m[151];
e.default = {
  check(ctx) {
    if (/\.client\.[a-z]+$/i.test(ctx.file) || /(?:^|\/)server\//.test(ctx.file)) return
    for (const b of blocks(ctx)) {
      if (b.setup) continue
      const code = blank(b.text)
      const re = /(?:^|[;\n])\s*(?:export\s+)?(?:const|let|var)\s+([\w$]+)\s*(?::[^=\n]+)?=\s*(ref|reactive|shallowRef|shallowReactive)\s*(?:<[^>\n]*>)?\s*\(/g
      for (const m of code.matchAll(re)) {
        const at = m.index + m[0].search(/\S/)
        if (depthAt(code, at) === 0)
          ctx.report(
            ctx.lineOf(b.offset + at),
            `${m[1]} = ${m[2]}() at module scope is shared by every request on the server; use useState('${m[1]}') or a store.`
          )
      }
    }
  }
}

return Object.assign(e, {  }) })();
m[157] = (() => { const e = {};
const { blank, closing } = m[58];
const SECRET = /secret|passw(?:or)?d|private|credential/i
const NOT_SECRET = /publishable|public|site/i
const CONFIG = /(?:^|\/|\.)nuxt\.config\.(?:ts|js|mjs|cjs)$/

function configs(ctx) {
  const out = new Set(['nuxt.config.ts', 'nuxt.config.js', 'nuxt.config.mjs'])
  for (const f of ctx.files) {
    if (CONFIG.test(f.path)) out.add(f.path)
    const dir = f.path.includes('/') ? f.path.slice(0, f.path.lastIndexOf('/') + 1) : ''
    if (dir) for (const ext of ['ts', 'js', 'mjs']) out.add(`${dir}nuxt.config.${ext}`)
  }
  return [...out]
}

e.default = {
  check(ctx) {
    for (const file of configs(ctx)) {
      const raw = ctx.read(file)
      if (!raw || !/runtimeConfig/.test(raw)) continue
      const code = blank(raw)
      const rc = /runtimeConfig\s*:\s*\{/.exec(code)
      if (!rc) continue
      const rcEnd = closing(code, rc.index + rc[0].length - 1)
      const pub = /(?<![\w$])public\s*:\s*\{|['"]public['"]\s*:\s*\{/g
      pub.lastIndex = rc.index
      const p = pub.exec(code)
      if (!p || p.index > rcEnd) continue
      const open = p.index + p[0].length - 1
      const end = closing(code, open)
      const re = /([\w$]+|(["'])[^"'\n]*\2)\s*:\s*([^,\n}]*)/g
      re.lastIndex = open + 1
      let depth = 0
      let last = open + 1
      for (const m of raw.matchAll(re)) {
        if (m.index >= end) break
        for (let i = last; i < m.index; i++) depth += code[i] === '{' ? 1 : code[i] === '}' ? -1 : 0
        last = m.index
        if (depth !== 0 || (code[m.index] !== raw[m.index] && !/^["']/.test(m[1]))) continue
        const key = m[1].replace(/["']/g, '')
        const env = /process\.env\.([\w$]+)/.exec(m[3])
        if ((SECRET.test(key) && !NOT_SECRET.test(key)) || (env && SECRET.test(env[1])))
          ctx.report(
            { file, line: raw.slice(0, m.index).split('\n').length },
            `runtimeConfig.public.${key} is sent to every browser; move it to the top level of runtimeConfig (server-only).`
          )
      }
    }
  }
}

return Object.assign(e, {  }) })();
m[158] = (() => { const e = {};
const APP = /(?:^|\/|\.)app\.vue$/
const ANNOUNCER = /<(?:NuxtRouteAnnouncer|nuxt-route-announcer)\b/

e.default = {
  check(ctx) {
    const apps = ctx.files.filter((f) => f.kind === 'vue' && APP.test(f.path))
    if (apps.length === 0) return
    const layouts = ctx.files.filter((f) => f.kind === 'vue' && /(?:^|\/)layouts\//.test(f.path))
    if ([...apps, ...layouts].some((f) => ANNOUNCER.test(ctx.read(f.path)))) return
    for (const app of apps) ctx.report({ file: app.path, line: 1 }, 'No NuxtRouteAnnouncer in app.vue or a layout; client-side page changes are not announced.')
  }
}

return Object.assign(e, {  }) })();
m[159] = (() => { const e = {};
const { findInCode } = m[58];
e.default = {
  check(ctx) {
    if (/(?:^|\/)(?:server|modules)\//.test(ctx.file) || /\.config\.[a-z]+$/i.test(ctx.file)) return
    for (const f of findInCode(ctx, /(?<![\w$.])process\s*\.\s*(env|client|server|dev|browser)\b/g)) {
      const what = f.match[1]
      const message =
        what === 'env'
          ? 'process.env is not available in the browser or from .env in production; use useRuntimeConfig().'
          : `Use import.meta.${what === 'browser' ? 'client' : what} instead of process.${what}.`
      ctx.report(ctx.lineOf(f.index), message)
    }
  }
}

return Object.assign(e, {  }) })();
m[160] = (() => { const e = {};
function codeOnly(s) {
  let out = ''
  let i = 0
  const blank = (end) => {
    out += s.slice(i, end).replace(/[^\n]/g, ' ')
    i = end
  }
  while (i < s.length) {
    const c = s[i]
    if (c === '/' && s[i + 1] === '/') blank(s.indexOf('\n', i) === -1 ? s.length : s.indexOf('\n', i))
    else if (c === '/' && s[i + 1] === '*') blank(s.indexOf('*/', i + 2) === -1 ? s.length : s.indexOf('*/', i + 2) + 2)
    else if (s.startsWith('<!--', i)) blank(s.indexOf('-->', i + 4) === -1 ? s.length : s.indexOf('-->', i + 4) + 3)
    else if (c === '"' || c === "'" || c === '`') {
      let j = i + 1
      while (j < s.length && s[j] !== c && (c === '`' || s[j] !== '\n')) j += s[j] === '\\' ? 2 : 1
      out += s.slice(i, j + 1)
      i = j + 1
    } else out += s[i++]
  }
  return out
}

const PATTERNS = [/addEventListener\(\s*['"`]unload['"`]/g, /\bon:?unload\s*=/gi, /\.on\(\s*['"`]unload['"`]/g]

e.default = {
  check(ctx) {
    const code = codeOnly(ctx.text)
    for (const re of PATTERNS)
      for (const m of code.matchAll(re))
        ctx.report(ctx.lineOf(m.index), 'An unload listener keeps the page out of the back/forward cache; use pagehide or visibilitychange.')
  }
}

return Object.assign(e, {  }) })();
m[161] = (() => { const e = {};
const BUNDLED = ['vite', 'webpack', 'tailwind', 'next', 'nuxt', 'astro', 'sveltekit', 'angular']

e.default = {
  check(ctx) {
    if ((ctx.profile?.stack || []).some((s) => BUNDLED.includes(s))) return
    const re = /@import\s+(url\(\s*)?['"]?([^'"\s);]+)/g
    const text = ctx.text.replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, ' '))
    for (const m of text.matchAll(re)) {
      if (/^tailwindcss/.test(m[2])) continue
      if (ctx.kind === 'html' && !/<style[\s>]/i.test(text.slice(0, m.index))) continue
      ctx.report(ctx.lineOf(m.index), `@import "${m[2]}" is fetched only after this stylesheet is parsed; use a <link rel="stylesheet"> or combine the files.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[162] = (() => { const e = {};
const { staticValue } = m[5];
function intoBlock(ctx, block) {
  const first = block.decls[0]
  const lead = first ? /^\s*/.exec(ctx.text.slice(block.open, first.start))[0] : ' '
  return { start: block.open, end: block.open, text: `${lead}font-display: swap;` }
}

function localOnly(block) {
  const sources = block.decls.filter((d) => d.prop === 'src')
  return sources.length > 0 && sources.every((d) => /\blocal\(/i.test(d.value) && !/\burl\(/i.test(d.value))
}

function swap(ctx, from) {
  const at = ctx.text.indexOf('fonts.googleapis.com', from)
  const end = at < 0 ? -1 : at + /^[^'")\s>]*/.exec(ctx.text.slice(at))[0].length
  if (end < 0) return undefined
  const url = ctx.text.slice(at, end)
  return { edits: [{ start: end, end, text: `${url.includes('?') ? (url.includes('&amp;') ? '&amp;' : '&') : '?'}display=swap` }] }
}

e.default = {
  fix: 'edit',
  check(ctx) {
    for (const block of ctx.css())
      if (block.atRule === 'font-face' && !localOnly(block) && !block.decls.some((d) => d.prop === 'font-display'))
        ctx.report(block.line, '@font-face has no font-display; add font-display: swap.', { edits: [intoBlock(ctx, block)] })
    for (const el of ctx.elements('link')) {
      const href = staticValue(el, 'href') || ''
      if (/fonts\.googleapis\.com\/css/.test(href) && !/[?&]display=/.test(href))
        ctx.report(el, 'The Google Fonts URL has no display parameter; add &display=swap.', swap(ctx, el.attrs.get('href').start))
    }
    if (!['css', 'scss', 'less'].includes(ctx.kind)) return
    for (const m of ctx.text.matchAll(/@import\s+(?:url\(\s*)?(['"]?)([^'")\s]*fonts\.googleapis\.com[^'")\s]*)\1/g))
      if (!/[?&]display=/.test(m[2]))
        ctx.report(ctx.lineOf(m.index), 'The Google Fonts @import has no display parameter; add &display=swap.', swap(ctx, m.index))
  }
}

return Object.assign(e, {  }) })();
m[163] = (() => { const e = {};
const { staticValue } = m[5];
e.default = {
  check(ctx) {
    const links = ctx.elements('link')
    const sheet = links.find((el) => /fonts\.googleapis\.com\/css/.test(staticValue(el, 'href') || ''))
    if (!sheet) return
    const ok = links.some(
      (el) =>
        /(^|\s)preconnect(\s|$)/i.test(staticValue(el, 'rel') || '') && /fonts\.gstatic\.com/.test(staticValue(el, 'href') || '') && el.attrs.has('crossorigin')
    )
    if (!ok)
      ctx.report(
        sheet,
        'Google Fonts files come from fonts.gstatic.com; add <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>, or self-host the fonts.'
      )
  }
}

return Object.assign(e, {  }) })();
m[164] = (() => { const e = {};
const { attrName, insertAttr } = m[10];
const { staticValue } = m[5];
e.default = {
  fix: 'edit',
  check(ctx) {
    for (const el of ctx.elements('link')) {
      if (el.spread) continue
      const rel = (staticValue(el, 'rel') || '').toLowerCase().split(/\s+/)
      if (!rel.includes('preload') || (staticValue(el, 'as') || '').toLowerCase() !== 'font') continue
      if (!el.attrs.has('crossorigin'))
        ctx.report(el, 'A font preload without crossorigin does not match the font request, so the font downloads twice; add crossorigin.', {
          edits: [insertAttr(el, { [attrName(ctx, el, 'crossorigin')]: el.dialect === 'jsx' ? 'anonymous' : true })]
        })
    }
  }
}

return Object.assign(e, {  }) })();
m[165] = (() => { const e = {};
e.default = {
  check(ctx) {
    for (const b of ctx.css()) {
      if (b.atRule !== 'font-face') continue
      const src = b.decls
        .filter((d) => d.prop === 'src')
        .map((d) => d.value)
        .join(',')
      if (!/url\(/.test(src) || /\.woff2\b|format\(\s*['"]?woff2/i.test(src)) continue
      const old = /\.(ttf|otf|eot|svg|woff)\b/i.exec(src)
      if (old) ctx.report(b.line, `@font-face loads a .${old[1].toLowerCase()} file with no WOFF2; convert the font to WOFF2 and list only that.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[166] = (() => { const e = {};
const LIMIT = 100 * 1024

e.default = {
  check(ctx) {
    for (const f of ctx.files)
      if (/\.gif$/i.test(f.path) && f.size > LIMIT)
        ctx.report({ file: f.path, line: 1 }, `${f.path} is a ${Math.round(f.size / 1024)} KiB GIF; encode it as a muted, looping MP4 or WebM <video>.`)
  }
}

return Object.assign(e, {  }) })();
m[167] = (() => { const e = {};
const { insertAttr } = m[10];
const { mayHave } = m[5];
const HOSTS =
  /\b(?:youtube(?:-nocookie)?\.com\/embed|player\.vimeo\.com|google\.[a-z.]+\/maps|maps\.google\.|openstreetmap\.org\/export|dailymotion\.com\/embed|open\.spotify\.com\/embed|w\.soundcloud\.com\/player)/

e.default = {
  fix: 'edit',
  check(ctx) {
    for (const el of ctx.elements('iframe')) {
      const src = el.attrs.get('src')
      if (src && HOSTS.test(src.value) && !mayHave(el, 'loading'))
        ctx.report(el, 'This embed loads with the page; add loading="lazy", or create it when the person presses play.', {
          edits: [insertAttr(el, { loading: 'lazy' })]
        })
    }
  }
}

return Object.assign(e, {  }) })();
m[168] = (() => { const e = {};
const { insertAttr } = m[10];
const { classTokens, literal, mayHave, staticValue } = m[5];
function fixOf(ctx, el) {
  const size = ctx.imageSize(literal(el.attrs.get('src')))
  if (!size) return undefined
  const text = `width="${size.width}" height="${size.height}"`
  if (el.attrs.has('width') || el.attrs.has('height')) return { suggest: `${text} (the size of the file)` }
  return ctx.imagesKeepRatio()
    ? { edits: [insertAttr(el, size)] }
    : { suggest: `${text}, with img { max-width: 100%; height: auto } in the styles so that it keeps its shape` }
}

e.default = {
  fix: 'edit',
  check(ctx) {
    for (const el of ctx.elements('img')) {
      if (el.spread || (mayHave(el, 'width') && mayHave(el, 'height'))) continue
      if (/aspect-ratio/.test(staticValue(el, 'style') || '') || classTokens(el).some((c) => /(^|:)aspect-/.test(c))) continue
      ctx.report(el, '<img> has no width and height, so it shifts the layout when it loads.', fixOf(ctx, el))
    }
  }
}

return Object.assign(e, {  }) })();
m[169] = (() => { const e = {};
const { findInCode } = m[58];
e.default = {
  check(ctx) {
    if (!/["'`](?:https:\/\/[^"'`]*\/)?web-vitals(?:[@/][^"'`]*)?["'`]/.test(ctx.text)) return
    const [hit] = findInCode(ctx, /\b(onFID|getFID)\b/g)
    if (hit) ctx.report(ctx.lineOf(hit.index), `${hit.match[1]} measures First Input Delay, which INP replaced and web-vitals 5 removed; use onINP.`)
  }
}

return Object.assign(e, {  }) })();
m[170] = (() => { const e = {};
e.default = {
  check(ctx) {
    const kb = Number(ctx.profile?.audit?.budgets?.imageKB) || 250
    for (const f of ctx.files)
      if (f.kind === 'image' && f.size > kb * 1000)
        ctx.report({ file: f.path, line: 1 }, `${f.path} is ${Math.round(f.size / 1000)} KB (budget ${kb} KB); resize it and encode as AVIF or WebP.`)
  }
}

return Object.assign(e, {  }) })();
m[171] = (() => { const e = {};
const { removeAttr } = m[10];
const { classTokens, literal } = m[5];
const HERO = /(^|[-_])(hero|banner|masthead|cover|lcp)([-_]|$)/i

e.default = {
  fix: 'edit',
  check(ctx) {
    for (const el of ctx.elements('img')) {
      if (el.spread || (literal(el.attrs.get('loading')) || '').toLowerCase() !== 'lazy') continue
      const high = (literal(el.attrs.get('fetchpriority')) || '').toLowerCase() === 'high' || el.attrs.has('priority')
      const hero = classTokens(el).some((t) => HERO.test(t))
      if (high)
        ctx.report(el, '<img> is marked high priority and loading="lazy"; remove loading="lazy" from the main image.', {
          edits: [removeAttr(ctx, el.attrs.get('loading'))]
        })
      else if (hero)
        ctx.report(el, '<img> looks like the hero image and has loading="lazy"; load it eagerly with fetchpriority="high".', {
          suggest: 'fetchpriority="high" in place of loading="lazy"'
        })
    }
  }
}

return Object.assign(e, {  }) })();
m[172] = (() => { const e = {};
const { removeAttr } = m[10];
const { isDocument, literal } = m[5];
const IMAGE_COMPONENT = /^(Image|Picture|NuxtImg|NuxtPicture|Img)$/
const lazy = (el) => (literal(el.attrs.get('loading')) || '').toLowerCase() === 'lazy'
const marked = (el) =>
  (literal(el.attrs.get('fetchpriority')) || '').toLowerCase() === 'high' ||
  (el.attrs.has('priority') && literal(el.attrs.get('priority')) !== 'false') ||
  (el.attrs.has('preload') && literal(el.attrs.get('preload')) !== 'false')

e.default = {
  fix: 'edit',
  check(ctx) {
    const images = ctx.elements().filter((el) => (!el.component && el.name === 'img') || (el.component && IMAGE_COMPONENT.test(el.name)))
    for (const el of images)
      if (lazy(el) && marked(el))
        ctx.report(el, 'This image is marked as the priority (LCP) image but is lazy-loaded; remove loading="lazy".', {
          edits: [removeAttr(ctx, el.attrs.get('loading'))]
        })
    if (!isDocument(ctx)) return
    const first = images.find((el) => !el.component && !el.ancestors.includes('noscript') && !el.ancestors.includes('template'))
    if (first && lazy(first) && !marked(first))
      ctx.report(
        first,
        'The first image of the page is probably in view and may be the LCP element; do not lazy-load it, and add fetchpriority="high" if it is the hero.'
      )
  }
}

return Object.assign(e, {  }) })();
m[173] = (() => { const e = {};
const RE = /(?:\bimport\s+(?:[\w*{}\s,]+\s+from\s+)?|\brequire\s*\(\s*|\bimport\s*\(\s*)['"](lodash|moment)['"]/g

e.default = {
  check(ctx) {
    const text = ctx.text
      .replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, ' '))
      .replace(/(^|[^:'"`])\/\/[^\n]*/g, (c, p) => p + ' '.repeat(c.length - p.length))
    for (const m of text.matchAll(RE)) {
      const tip =
        m[1] === 'lodash' ? 'import from lodash-es or use the platform (structuredClone, Array methods)' : 'use Intl.DateTimeFormat or a small date library'
      ctx.report(ctx.lineOf(m.index), `"${m[1]}" ships the whole library to the browser; ${tip}.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[174] = (() => { const e = {};
const { mayHave, staticValue } = m[5];
const DESTINATIONS = new Set(['fetch', 'font', 'image', 'script', 'style', 'track', 'json', 'text'])

e.default = {
  check(ctx) {
    for (const el of ctx.elements('link')) {
      if (!(staticValue(el, 'rel') || '').toLowerCase().split(/\s+/).includes('preload')) continue
      if (!mayHave(el, 'as')) ctx.report(el, 'A preload without as is ignored or fetched twice; add as="image", "font", "script", "style" or "fetch".')
      else {
        const as = staticValue(el, 'as')
        if (as !== null && !DESTINATIONS.has(as.trim().toLowerCase()))
          ctx.report(el, `as="${as}" is not a preload destination, so the browser ignores this link.`)
      }
    }
  }
}

return Object.assign(e, {  }) })();
m[175] = (() => { const e = {};
const { mayHave, staticValue } = m[5];
e.default = {
  check(ctx) {
    for (const el of ctx.elements('script')) {
      if (!el.ancestors.includes('head') || !el.attrs.has('src') || el.spread) continue
      const type = (staticValue(el, 'type') || '').toLowerCase()
      if (type && !/^(text|application)\/(javascript|ecmascript)$/.test(type)) continue
      if (mayHave(el, 'defer') || mayHave(el, 'async')) continue
      ctx.report(el, `<script src="${staticValue(el, 'src') || '…'}"> blocks rendering; add defer.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[176] = (() => { const e = {};
const { literal } = m[5];
function speculationScripts(elements, text) {
  const out = []
  for (const el of elements) {
    if ((literal(el.attrs.get('type')) || '').toLowerCase() !== 'speculationrules') continue
    if (el.attrs.has('src')) {
      out.push({ el, src: true })
      continue
    }
    if (el.end === undefined) continue
    const open = text.indexOf('>', el.index)
    const close = text.lastIndexOf('<', el.end - 1)
    if (open === -1 || close <= open) continue
    const body = text.slice(open + 1, close).trim()
    if (!body || /\{\{|\{%|<%|<\?|\$\{|\{@html/.test(body) || /^\{\s*[A-Za-z_$]/.test(body)) continue
    try {
      out.push({ el, data: JSON.parse(body) })
    } catch (err) {
      out.push({ el, error: err.message.split('\n')[0] })
    }
  }
  return out
}

function patternTest(pattern) {
  if (typeof pattern !== 'string' || !pattern.startsWith('/')) return undefined
  const source = pattern
    .replace(/[.$]/g, '\\$&')
    .replace(/\((\?:)?\^\|/g, '((?<=\\?)|')
    .replace(/:[A-Za-z_]\w*/g, '[^/]+')
    .replace(/\*/g, '.*')
  try {
    const re = new RegExp(`^${source}$`)
    const query = pattern.includes('?')
    return (href) => re.test(query ? href : href.split('?')[0])
  } catch {
    return undefined
  }
}

function whereMatches(where, href) {
  if (!where || typeof where !== 'object') return undefined
  if (where.and) {
    const all = [where.and].flat().map((w) => whereMatches(w, href))
    return all.includes(false) ? false : all.includes(undefined) ? undefined : true
  }
  if (where.or) {
    const all = [where.or].flat().map((w) => whereMatches(w, href))
    return all.includes(true) ? true : all.includes(undefined) ? undefined : false
  }
  if (where.not) {
    const inner = whereMatches(where.not, href)
    return inner === undefined ? undefined : !inner
  }
  if (where.href_matches === undefined) return undefined
  const all = [where.href_matches].flat().map((p) => patternTest(p)?.(href))
  return all.includes(true) ? true : all.includes(undefined) ? undefined : false
}

return Object.assign(e, { speculationScripts, whereMatches }) })();
m[177] = (() => { const e = {};
const { literal } = m[5];
const { parseMarkup } = m[1];
const { speculationScripts, whereMatches } = m[176];
const MARKUP = ['html', 'angular', 'vue', 'svelte', 'astro', 'jsx']
const UNSAFE = /\/(?:log-?out|sign-?out|log-?off|wyloguj)(?![\w-])|[?&](?:add-to-cart|add_to_cart|logout)\b/i

e.default = {
  check(ctx) {
    const scripts = []
    const unsafe = []
    for (const f of ctx.files) {
      if (!MARKUP.includes(f.kind)) continue
      const text = ctx.read(f.path)
      const rules = text.includes('speculationrules')
      if (!rules && !UNSAFE.test(text)) continue
      const { elements } = parseMarkup(text, f.kind)
      if (rules)
        for (const s of speculationScripts(
          elements.filter((e) => e.name === 'script'),
          text
        ))
          if (s.data) scripts.push({ ...s, file: f.path })
      for (const el of elements) {
        const href = literal(el.attrs.get('href')) ?? literal(el.attrs.get('to'))
        if (href?.startsWith('/') && UNSAFE.test(href)) unsafe.push({ href, at: `${f.path}:${el.line}` })
      }
    }
    for (const s of scripts)
      for (const action of ['prefetch', 'prerender']) {
        const rules = Array.isArray(s.data?.[action]) ? s.data[action] : []
        const hit = unsafe.find((u) => rules.some((r) => (Array.isArray(r?.urls) && r.urls.includes(u.href)) || whereMatches(r?.where, u.href) === true))
        if (!hit) continue
        ctx.report(
          { file: s.file, line: s.el.line },
          `The ${action} rule covers ${hit.href} (linked in ${hit.at}), so the browser may request it before anyone clicks; exclude it with "not".`
        )
        break
      }
  }
}

return Object.assign(e, {  }) })();
m[178] = (() => { const e = {};
const { speculationScripts } = m[176];
const EAGERNESS = ['immediate', 'eager', 'moderate', 'conservative']

function problem(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return 'the rules must be one JSON object'
  for (const action of ['prefetch', 'prerender']) {
    if (data[action] === undefined) continue
    if (!Array.isArray(data[action])) return `"${action}" must be a list of rules`
    for (const rule of data[action]) {
      if (!rule || typeof rule !== 'object') return `"${action}" holds something that is not a rule`
      if (rule.urls === undefined && rule.where === undefined) return `a "${action}" rule has neither "urls" nor "where"`
      if (rule.urls !== undefined && rule.where !== undefined) return `a "${action}" rule has both "urls" and "where"`
      if (rule.eagerness !== undefined && !EAGERNESS.includes(rule.eagerness)) return `"${rule.eagerness}" is not an eagerness; use ${EAGERNESS.join(', ')}`
    }
  }
  return null
}

e.default = {
  check(ctx) {
    for (const s of speculationScripts(ctx.elements('script'), ctx.text)) {
      if (s.src) ctx.report(s.el, 'A speculationrules script cannot have src; inline the rules or send the Speculation-Rules header.')
      else if (s.error) ctx.report(s.el, `The speculation rules are not valid JSON (${s.error}), so the browser ignores all of them.`)
      else {
        const p = problem(s.data)
        if (p) ctx.report(s.el, `Speculation rules: ${p}, so the browser ignores it.`)
      }
    }
  }
}

return Object.assign(e, {  }) })();
m[179] = (() => { const e = {};
const { staticValue } = m[5];
e.default = {
  check(ctx) {
    for (const el of ctx.elements(['img', 'source'])) {
      const srcset = staticValue(el, 'srcset')
      if (el.spread || !srcset) continue
      const descriptors = srcset.split(',').map((c) => c.trim().split(/\s+/)[1] || '1x')
      const widths = descriptors.some((d) => /^\d+w$/.test(d))
      if (widths && descriptors.some((d) => /^\d*\.?\d+x$/.test(d)))
        ctx.report(el, 'srcset mixes width (w) and density (x) descriptors; use w for every candidate.')
      else if (widths && !el.attrs.has('sizes'))
        ctx.report(el, 'srcset uses width descriptors but there is no sizes, so the browser assumes 100vw and fetches a larger file than needed; add sizes.')
    }
  }
}

return Object.assign(e, {  }) })();
m[180] = (() => { const e = {};
const { mayHave, staticValue } = m[5];
e.default = {
  check(ctx) {
    for (const el of ctx.elements('script')) {
      if (el.spread || el.ancestors.includes('head')) continue
      const src = staticValue(el, 'src')
      if (!src || !/^(https?:)?\/\//i.test(src.trim())) continue
      const type = (staticValue(el, 'type') || '').toLowerCase()
      if (type && !/^(text|application)\/(javascript|ecmascript)$/.test(type)) continue
      if (mayHave(el, 'async') || mayHave(el, 'defer')) continue
      ctx.report(el, `<script src="${src.slice(0, 60)}"> blocks the parser; add async (independent tags) or defer (ordered).`)
    }
  }
}

return Object.assign(e, {  }) })();
m[181] = (() => { const e = {};
e.default = {
  check(ctx) {
    if (/@jsxImportSource\s+react/.test(ctx.text) || !/["']@(?:builder\.io\/qwik|qwik\.dev\/core)|\bcomponent\$\s*\(/.test(ctx.text)) return
    for (const el of ctx.elements()) {
      if (el.component) continue
      for (const a of el.attrs.values()) if (/^on[A-Z]\w*$/.test(a.raw)) ctx.report(a, `Qwik ignores ${a.raw}; write ${a.raw}$.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[182] = (() => { const e = {};
const { findInCode } = m[58];
e.default = {
  check(ctx) {
    const lines = ctx.text.split('\n')
    for (const { index } of findInCode(ctx, /(?<![\w$.])useVisibleTask\$\s*\(/g)) {
      const line = ctx.lineOf(index)
      if (lines.slice(Math.max(0, line - 3), line).some((l) => /\/\/|\*\//.test(l))) continue
      ctx.report(
        line,
        'A visible task runs code before anyone interacts; use a loader, useComputed$ or an event handler, or say in a comment why it is needed.'
      )
    }
  }
}

return Object.assign(e, {  }) })();
m[183] = (() => { const e = {};
const MAP = /\.(?:map|flatMap)\(\s*(?:function\s*[\w$]*\s*)?\(([^)]*)\)/g

function splitParams(src) {
  const out = []
  let depth = 0
  let cur = ''
  for (const c of src) {
    if ('{[('.includes(c)) depth++
    if ('}])'.includes(c)) depth--
    if (c === ',' && depth === 0) {
      out.push(cur.trim())
      cur = ''
    } else cur += c
  }
  out.push(cur.trim())
  return out
}

function indexParam(text, before) {
  const from = Math.max(0, before - 800)
  let name = null
  for (const m of text.slice(from, before).matchAll(MAP)) {
    const p = splitParams(m[1])[1]
    name = p ? p.replace(/[:=].*$/, '').trim() : null
  }
  return name && /^[\w$]+$/.test(name) ? name : null
}

e.default = {
  check(ctx) {
    for (const el of ctx.elements()) {
      const key = el.attrs.get('key')
      if (!key?.dynamic) continue
      const index = indexParam(ctx.text, el.index)
      if (!index) continue
      const ids = (key.value.replace(/(["'])(?:(?!\1).)*\1/g, '').match(/[A-Za-z_$][\w$]*/g) || []).filter((w) => !['String', 'toString'].includes(w))
      if (ids.length === 1 && ids[0] === index) ctx.report(el, `key={${key.value}} uses the array index; use a stable id from the data.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[184] = (() => { const e = {};
const { classTokens } = m[5];
const PROPS = new Set(['height', 'min-height', 'max-height', 'block-size', 'min-block-size'])

e.default = {
  check(ctx) {
    for (const block of ctx.css()) {
      for (const d of block.decls) {
        if (!PROPS.has(d.prop) || !/\b100vh\b/.test(d.value)) continue
        if (block.decls.some((o) => o.prop === d.prop && /\b\d+(dvh|svh|lvh)\b/.test(o.value))) continue
        ctx.report(d.line, `${d.prop}: 100vh is taller than the visible area on mobile; use 100dvh or 100svh.`)
      }
    }
    if (['css', 'scss', 'less'].includes(ctx.kind)) return
    for (const el of ctx.elements()) {
      const cls = classTokens(el)
      const screen = cls.find((c) => /(^|:)(min-|max-)?h-screen$/.test(c))
      if (screen && !cls.some((c) => /(^|:)(min-|max-)?h-(dvh|svh|lvh)$/.test(c)))
        ctx.report(el, `${screen} is 100vh; use ${screen.replace('screen', 'dvh')} or ${screen.replace('screen', 'svh')}.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[185] = (() => { const e = {};
const { fullSelector } = m[0];
const FIELD = /(?:^|[\s>+~])(?:input|select|textarea)(?![\w-])[^\s>+~]*$/
const NO_TEXT = /\[type=["']?(?:checkbox|radio|range|color|file|button|submit|reset|image|hidden)/
const DESKTOP = /pointer:\s*fine|hover:\s*hover|min-width|width\s*>|@media[^{]*\bprint\b/

function px(value) {
  const m = /^(\d*\.?\d+)(px|rem|pt)$/.exec(value)
  return m ? Number(m[1]) * { px: 1, rem: 16, pt: 4 / 3 }[m[2]] : null
}

e.default = {
  check(ctx) {
    for (const b of ctx.css()) {
      if (b.parents.some((p) => DESKTOP.test(p))) continue
      const size = b.decls.find((d) => d.prop === 'font-size')
      const value = size ? px(size.value) : null
      if (value === null || value >= 16) continue
      const field = fullSelector(b)
        .split(',')
        .map((s) => s.trim())
        .find((s) => FIELD.test(s) && !NO_TEXT.test(s) && !/::[\w-]+$/.test(s))
      if (field) ctx.report(size, `${field} has ${size.value} text; below 16px iOS Safari zooms the page when the field gets focus.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[186] = (() => { const e = {};
const PROPS = /^(width|min-width|inline-size|min-inline-size)$/
const EXEMPT = /(^|[\s.#_-])(table|pre|code|canvas|carousel|slider|track|scroller|marquee)([\s.:_-]|$)/i
const WIDE_QUERY = /^@(media|container)\b.*(min-width|min-inline-size|width\s*>|inline-size\s*>)/

function px(v) {
  const m = /^(\d*\.?\d+)(px|rem|em)$/.exec(v)
  return m ? Number(m[1]) * (m[2] === 'px' ? 1 : 16) : 0
}

e.default = {
  check(ctx) {
    for (const b of ctx.css()) {
      if (b.atRule || EXEMPT.test(b.prelude) || b.parents.some((p) => WIDE_QUERY.test(p))) continue
      const capped = b.decls.some((d) => d.prop === 'max-width' || d.prop === 'max-inline-size')
      for (const d of b.decls) {
        if (!PROPS.test(d.prop) || px(d.value) <= 320) continue
        if (capped && !d.prop.startsWith('min-')) continue
        ctx.report(
          d.line,
          `${d.prop}: ${d.value} is wider than a 320px screen and forces sideways scrolling; use max-width: ${d.value} or min(100%, ${d.value}).`
        )
      }
    }
  }
}

return Object.assign(e, {  }) })();
m[187] = (() => { const e = {};
const { fullSelector } = m[0];
const { classTokens } = m[5];
const REVEAL = (d) =>
  (d.prop === 'display' && d.value !== 'none') || (d.prop === 'visibility' && d.value === 'visible') || (d.prop === 'opacity' && Number.parseFloat(d.value) > 0)
const FOCUS = /:focus(-within|-visible)?/
const FOCUS_ALL = /:focus(-within|-visible)?/g
const TW_REVEAL = /^group-hover:(block|flex|inline-flex|grid|inline-block|visible|opacity-100)$/

function selectorList(sel) {
  const out = []
  let depth = 0
  let start = 0
  for (let i = 0; i < sel.length; i++) {
    const c = sel[i]
    if (c === '(' || c === '[') depth++
    else if (c === ')' || c === ']') depth--
    else if (c === ',' && depth === 0) {
      out.push(sel.slice(start, i).trim())
      start = i + 1
    }
  }
  out.push(sel.slice(start).trim())
  return out.filter(Boolean)
}

e.default = {
  check(ctx) {
    const blocks = ctx.css()
    const selectors = blocks.filter((b) => !b.atRule).flatMap((b) => selectorList(fullSelector(b)))
    const focusKeys = new Set(selectors.filter((s) => FOCUS.test(s)).map((s) => s.replace(FOCUS_ALL, ':STATE')))
    for (const b of blocks) {
      if (b.atRule || !b.decls.some(REVEAL)) continue
      const own = selectorList(fullSelector(b))
      for (const s of own) {
        if (!/:hover(?=\s|[>+~])/.test(s)) continue
        if (focusKeys.has(s.replace(/:hover/g, ':STATE'))) continue
        ctx.report(b.line, `"${s}" shows content on hover only; reveal it on :focus-within too and keep it reachable on touch.`)
        break
      }
    }
    if (['css', 'scss', 'less'].includes(ctx.kind)) return
    for (const el of ctx.elements()) {
      const cls = classTokens(el)
      const hover = cls.find((c) => TW_REVEAL.test(c))
      if (hover && !cls.some((c) => /^group-focus(-within|-visible)?:/.test(c)))
        ctx.report(el, `${hover} shows content on hover only; add ${hover.replace('group-hover:', 'group-focus-within:')}.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[188] = (() => { const e = {};
const VIEWPORT = /\d(?:[sld]?(?:vw|vh|vi|vb)|vmin|vmax)\b/
const ZOOMABLE = /\d(?:rem|em|px|ch|ex|lh|rlh|pt)\b|\d%/

e.default = {
  check(ctx) {
    for (const b of ctx.css())
      for (const d of b.decls)
        if (d.prop === 'font-size' && VIEWPORT.test(d.value) && !ZOOMABLE.test(d.value) && !d.value.includes('var('))
          ctx.report(
            d.line,
            `font-size: ${d.value} uses only viewport units, so zoom cannot enlarge it; use clamp(1rem, 0.9rem + 1vw, 1.5rem) with rem bounds.`
          )
  }
}

return Object.assign(e, {  }) })();
m[189] = (() => { const e = {};
e.default = {
  check(ctx) {
    let cover = null
    for (const f of ctx.files) {
      if (['image', 'svg', 'font'].includes(f.kind)) continue
      const text = ctx.read(f.path)
      if (/safe-area-(?:max-)?inset-|\b(?:p|m)[tblrxy]?-safe\b/.test(text)) return
      const at =
        cover || !['html', 'jsx', 'ts', 'vue', 'astro', 'svelte'].includes(f.kind)
          ? -1
          : text.search(/viewport-fit\s*=\s*cover|viewportFit\s*:\s*["']cover["']/)
      if (at !== -1) cover = { file: f.path, line: text.slice(0, at).split('\n').length }
    }
    if (cover) ctx.report(cover, 'viewport-fit=cover puts the page under the notch and the home indicator, and nothing uses env(safe-area-inset-*).')
  }
}

return Object.assign(e, {  }) })();
m[190] = (() => { const e = {};
const { staticValue } = m[5];
const { isEmail } = m[98];
e.default = {
  fix: 'suggest',
  check(ctx) {
    if (isEmail(ctx)) return
    const all = ctx.elements()
    for (const head of ctx.elements('head')) {
      const inside = all.filter((e) => e.ancestors.includes('head') && e.index > head.index && (head.end === undefined || e.index < head.end))
      if (inside.some((e) => e.component || e.name === 'slot')) continue
      const vp = inside.find((e) => e.name === 'meta' && (staticValue(e, 'name') || '').toLowerCase() === 'viewport')
      if (!vp)
        ctx.report(head, 'The document has no viewport meta tag.', {
          suggest: '<meta name="viewport" content="width=device-width, initial-scale=1"> in <head>, then look at the page on a phone'
        })
      else if (!/width\s*=\s*device-width/i.test(staticValue(vp, 'content') || 'width=device-width'))
        ctx.report(vp, 'The viewport meta tag does not set width=device-width.')
    }
  }
}

return Object.assign(e, {  }) })();
m[191] = (() => { const e = {};
const STYLE = /<style\b([^>]*)>([\s\S]*?)<\/style\s*>/gi

function scssBlocks(ctx) {
  if (ctx.kind === 'scss') return [{ text: ctx.text, offset: 0 }]
  if (!['vue', 'svelte', 'astro'].includes(ctx.kind)) return []
  const out = []
  STYLE.lastIndex = 0
  let m
  while ((m = STYLE.exec(ctx.text))) {
    if (!/\blang\s*=\s*["']?scss\b/i.test(m[1])) continue
    out.push({ text: m[2], offset: m.index + m[0].indexOf('>') + 1 })
  }
  return out
}

function blankScss(text, { strings = false } = {}) {
  const out = text.split('')
  const wipe = (a, b) => {
    for (let k = a; k < b && k < text.length; k++) if (out[k] !== '\n') out[k] = ' '
  }
  let i = 0
  while (i < text.length) {
    const c = text[i]
    if (c === '/' && text[i + 1] === '*') {
      const e = text.indexOf('*/', i + 2)
      const end = e === -1 ? text.length : e + 2
      wipe(i, end)
      i = end
      continue
    }
    if (c === '/' && text[i + 1] === '/' && text[i - 1] !== ':') {
      const e = text.indexOf('\n', i)
      const end = e === -1 ? text.length : e
      wipe(i, end)
      i = end
      continue
    }
    if (c === '"' || c === "'") {
      let j = i + 1
      while (j < text.length && text[j] !== c && text[j] !== '\n') j += text[j] === '\\' ? 2 : 1
      if (strings) wipe(i + 1, j)
      i = j + 1
      continue
    }
    i++
  }
  return out.join('')
}

function findInScss(ctx, re, options) {
  const found = []
  for (const block of scssBlocks(ctx)) {
    const code = blankScss(block.text, options)
    re.lastIndex = 0
    let m
    while ((m = re.exec(code))) {
      found.push({ match: m, index: block.offset + m.index, at: m.index, code, offset: block.offset, raw: block.text })
      if (m[0] === '') re.lastIndex++
    }
  }
  return found
}

function functionRanges(code) {
  const out = []
  const re = /@function\s+([\w-]+)\s*\(/g
  let m
  while ((m = re.exec(code))) {
    const open = code.indexOf('{', m.index)
    if (open < 0) break
    let depth = 0
    let end = code.length
    for (let i = open; i < code.length; i++) {
      if (code[i] === '{') depth++
      else if (code[i] === '}' && --depth === 0) {
        end = i + 1
        break
      }
    }
    out.push({ name: m[1], start: m.index, end, body: code.slice(open, end) })
  }
  return out
}

return Object.assign(e, { scssBlocks, blankScss, findInScss, functionRanges }) })();
m[192] = (() => { const e = {};
const { findInScss } = m[191];
const CSS_FUNCTION = /(?:var|env|attr|calc|min|max|clamp|rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch|color|url|image-set|repeat|minmax|fit-content)\s*$/i

function enclosingParen(code, from, to) {
  let depth = 0
  for (let i = to - 1; i >= from; i--) {
    if (code[i] === ')') depth++
    else if (code[i] === '(') {
      if (depth === 0) return i
      depth--
    }
  }
  return -1
}

function openOf(code, close) {
  let depth = 0
  for (let i = close; i >= 0; i--) {
    if (code[i] === ')') depth++
    else if (code[i] === '(' && --depth === 0) return i
  }
  return -1
}

e.default = {
  check(ctx) {
    const lines = new Set()
    for (const f of findInScss(ctx, /\//g, { strings: true })) {
      const p = f.at
      const code = f.code
      if (code[p - 1] === '\\' || code[p - 1] === '/' || code[p + 1] === '/') continue
      const start = Math.max(code.lastIndexOf(';', p), code.lastIndexOf('{', p), code.lastIndexOf('}', p)) + 1
      const statement = code.slice(start, p)
      if (/^\s*(?:@media|@supports|@container|@include\s+media|--)/.test(statement)) continue
      const interp = code.lastIndexOf('#{', p)
      if (interp >= start && code.indexOf('}', interp) > p) continue
      const open = enclosingParen(code, start, p)
      let division = false
      if (open >= 0) {
        if (/[\w$-]/.test(code[open - 1] || '')) continue
        division = true
      } else {
        const left = code.slice(start, p).trimEnd()
        const right = code.slice(p + 1).trimStart()
        if (/\$[\w-]+$/.test(left) || /^[$(]/.test(right)) division = true
        else if (left.endsWith(')')) {
          const o = openOf(code, start + left.length - 1)
          division = o >= 0 && !CSS_FUNCTION.test(code.slice(start, o))
        }
      }
      if (!division) continue
      const line = ctx.lineOf(f.index)
      if (lines.has(line)) continue
      lines.add(line)
      ctx.report(line, 'Division with / is deprecated in Sass; use math.div() from sass:math.')
    }
  }
}

return Object.assign(e, {  }) })();
m[193] = (() => { const e = {};
const { findInScss } = m[191];
e.default = {
  check(ctx) {
    for (const f of findInScss(ctx, /@extend\s+([^;{}]+)/g)) {
      const target = f.match[1].replace(/!optional/, '').trim()
      if (target.split(',').every((t) => t.trim().startsWith('%'))) continue
      ctx.report(ctx.lineOf(f.index), `@extend ${target} extends a real selector; extend a %placeholder or use a mixin.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[194] = (() => { const e = {};
const { findInScss, functionRanges } = m[191];
const TARGET = new Map(
  Object.entries({
    'map-get': 'map.get',
    'map-merge': 'map.merge',
    'map-remove': 'map.remove',
    'map-keys': 'map.keys',
    'map-values': 'map.values',
    'map-has-key': 'map.has-key',
    nth: 'list.nth',
    'set-nth': 'list.set-nth',
    length: 'list.length',
    join: 'list.join',
    append: 'list.append',
    zip: 'list.zip',
    index: 'list.index',
    'list-separator': 'list.separator',
    'is-bracketed': 'list.is-bracketed',
    'str-length': 'string.length',
    'str-index': 'string.index',
    'str-insert': 'string.insert',
    'str-slice': 'string.slice',
    'to-upper-case': 'string.to-upper-case',
    'to-lower-case': 'string.to-lower-case',
    'unique-id': 'string.unique-id',
    quote: 'string.quote',
    unquote: 'string.unquote',
    percentage: 'math.percentage',
    unit: 'math.unit',
    unitless: 'math.is-unitless',
    comparable: 'math.compatible',
    ceil: 'math.ceil',
    floor: 'math.floor',
    'type-of': 'meta.type-of',
    inspect: 'meta.inspect',
    'variable-exists': 'meta.variable-exists',
    'global-variable-exists': 'meta.global-variable-exists',
    'function-exists': 'meta.function-exists',
    'mixin-exists': 'meta.mixin-exists',
    'feature-exists': 'meta.feature-exists',
    'content-exists': 'meta.content-exists',
    'get-function': 'meta.get-function',
    call: 'meta.call',
    keywords: 'meta.keywords',
    'selector-nest': 'selector.nest',
    'selector-append': 'selector.append',
    'selector-extend': 'selector.extend',
    'selector-replace': 'selector.replace',
    'selector-unify': 'selector.unify',
    'is-superselector': 'selector.is-superselector',
    'simple-selectors': 'selector.simple-selectors',
    'selector-parse': 'selector.parse',
    mix: 'color.mix',
    'adjust-color': 'color.adjust',
    'scale-color': 'color.scale',
    'change-color': 'color.change',
    complement: 'color.complement',
    'ie-hex-str': 'color.ie-hex-str'
  })
)

const NAMES = [...TARGET.keys()].sort((a, b) => b.length - a.length)
const CALL = new RegExp(`(?<![\\w.$%@-])(${NAMES.join('|')})\\s*\\(`, 'g')

e.default = {
  check(ctx) {
    const own = new Set()
    for (const f of findInScss(ctx, /@(?:function|mixin)\s+([\w-]+)/g)) own.add(f.match[1])
    for (const f of findInScss(ctx, CALL, { strings: true })) {
      const name = f.match[1]
      if (own.has(name)) continue
      if (functionRanges(f.code).some((r) => r.name === name && f.at >= r.start && f.at < r.end)) continue
      const statement = f.code.slice(0, f.at).split(/[;{}]/).pop()
      if (/^\s*--/.test(statement)) continue
      const target = TARGET.get(name)
      ctx.report(ctx.lineOf(f.index), `${name}() is a deprecated global; @use 'sass:${target.split('.')[0]}' and call ${target}().`)
    }
  }
}

return Object.assign(e, {  }) })();
m[195] = (() => { const e = {};
const { findInScss } = m[191];
function isPlainCss(part) {
  const p = part.trim()
  if (/^url\(/i.test(p)) return true
  const m = /^(["'])(.*?)\1\s*(.*)$/.exec(p)
  if (!m) return true
  return /\.css$/i.test(m[2]) || /^https?:\/\//i.test(m[2]) || m[2] === 'tailwindcss' || m[3].trim() !== ''
}

e.default = {
  check(ctx) {
    for (const f of findInScss(ctx, /@import\s+([^;{}]+)/g)) {
      const parts = f.match[1].split(/,(?=\s*["']|\s*url\()/)
      if (parts.every(isPlainCss)) continue
      ctx.report(ctx.lineOf(f.index), '@import is deprecated in Sass; load the file with @use (or @forward to re-export).')
    }
  }
}

return Object.assign(e, {  }) })();
m[196] = (() => { const e = {};
const { closing } = m[58];
const { findInScss } = m[191];
const ADJUST = /(?<![\w.$%@-])(darken|lighten|adjust-hue|desaturate|opacify|fade-in|transparentize|fade-out|saturate)\s*\(/g
const GETTER = /(?<![\w$%@-])((?:color\.)?(?:red|green|blue|hue|saturation|lightness|whiteness|blackness))\s*\(/g

e.default = {
  check(ctx) {
    const own = new Set()
    for (const f of findInScss(ctx, /@function\s+([\w-]+)/g)) own.add(f.match[1])
    for (const f of findInScss(ctx, ADJUST, { strings: true })) {
      const name = f.match[1]
      if (own.has(name)) continue
      const open = f.at + f.match[0].length - 1
      const end = closing(f.code, open)
      if (name === 'saturate' && (end < 0 || !/,/.test(f.code.slice(open, end)))) continue
      ctx.report(ctx.lineOf(f.index), `${name}() is deprecated; use color.scale() or color.adjust() from sass:color.`)
    }
    for (const f of findInScss(ctx, GETTER, { strings: true })) {
      const name = f.match[1]
      if (own.has(name) || (!name.startsWith('color.') && !/\$/.test(f.code.slice(f.at, f.at + 60).split(')')[0]))) continue
      ctx.report(ctx.lineOf(f.index), `${name}() is deprecated; use color.channel($color, '${name.replace('color.', '')}', $space: ...).`)
    }
  }
}

return Object.assign(e, {  }) })();
m[197] = (() => { const e = {};
const { literal } = m[5];
function literalClasses(el) {
  const a = el.attrs.get('class')
  if (!a) return []
  const v = literal(a)
  if (v === null || /[{}$]/.test(v)) return null
  return v.split(/\s+/).filter(Boolean)
}

function splitClass(token) {
  let depth = 0
  let cut = -1
  for (let i = 0; i < token.length; i++) {
    const c = token[i]
    if (c === '[' || c === '(') depth++
    else if (c === ']' || c === ')') depth--
    else if (c === ':' && depth === 0) cut = i
  }
  let utility = token.slice(cut + 1)
  let important = false
  if (utility.startsWith('!') || utility.endsWith('!')) {
    important = true
    utility = utility.replace(/^!|!$/g, '')
  }
  return { variants: token.slice(0, cut + 1), utility, important }
}

const DEP_KEYS = ['dependencies', 'devDependencies', 'peerDependencies', 'optionalDependencies']

function majorOf(pkg, name) {
  for (const k of DEP_KEYS) {
    const range = pkg?.[k]?.[name]
    if (typeof range !== 'string') continue
    const m = /(\d+)/.exec(range.replace(/^(?:workspace:|npm:[^@]+@)/, ''))
    return m ? Number(m[1]) : null
  }
  return null
}

const hasDep = (pkg, name) => DEP_KEYS.some((k) => typeof pkg?.[k]?.[name] === 'string')

function packages(ctx) {
  const found = new Map()
  const load = (dir) => {
    if (found.has(dir)) return found.get(dir)
    const p = dir ? `${dir}/package.json` : 'package.json'
    const text = ctx.read(p)
    let pkg = null
    try {
      pkg = text ? JSON.parse(text) : null
    } catch {
      pkg = null
    }
    const entry = pkg ? { dir, path: p, pkg, text, files: [] } : null
    found.set(dir, entry)
    return entry
  }
  load('')
  for (const f of ctx.files) {
    const parts = f.path.split('/').slice(0, -1)
    for (let n = parts.length; n >= 0; n--) {
      const entry = load(parts.slice(0, n).join('/'))
      if (entry) {
        entry.files.push(f)
        break
      }
    }
  }
  return [...found.values()].filter(Boolean)
}

function lineOfMatch(text, re) {
  const m = re.exec(text)
  return m ? text.slice(0, m.index).split('\n').length : 1
}

return Object.assign(e, { literalClasses, splitClass, majorOf, hasDep, packages, lineOfMatch }) })();
m[198] = (() => { const e = {};
const { hasDep, lineOfMatch, packages } = m[197];
e.default = {
  check(ctx) {
    for (const p of packages(ctx))
      if (hasDep(p.pkg, 'node-sass'))
        ctx.report({ file: p.path, line: lineOfMatch(p.text, /"node-sass"\s*:/) }, 'node-sass is deprecated LibSass; install sass (or sass-embedded) instead.')
  }
}

return Object.assign(e, {  }) })();
m[199] = (() => { const e = {};
const { findInScss, functionRanges } = m[191];
const N = '-?[\\d.]+(?:px)?'
const PATTERNS = [
  new RegExp(`math\\.div\\(\\s*${N}\\s*,[^()]*\\)\\s*\\*\\s*1rem|1rem\\s*\\*\\s*math\\.div\\(\\s*${N}\\s*,`, 'g'),
  new RegExp(`\\(\\s*${N}\\s*\\/\\s*[\\w$.-]+\\s*\\)\\s*\\*\\s*1rem|1rem\\s*\\*\\s*\\(\\s*${N}\\s*\\/`, 'g'),
  new RegExp(`#\\{\\s*(?:${N}\\s*\\/[^}]*|math\\.div\\(\\s*${N}[^}]*)\\}rem`, 'g'),
  new RegExp(`calc\\(\\s*${N}(?:rem)?\\s*\\/\\s*[\\d.]+(?:px)?(?:\\s*\\*\\s*1rem)?\\s*\\)`, 'g'),
  new RegExp(`(?<![\\w.$(-])${N}\\s*\\/\\s*(?:16|\\$[\\w-]*(?:base|root|font-size)[\\w-]*)(?:px)?\\s*\\*\\s*1rem`, 'g')
]
const CSS_RULE_PROPS = /^(font-size|padding(-[a-z-]+)?|margin(-[a-z-]+)?|gap|row-gap|column-gap)$/
const RAW_PX = /(?<![\w.(-])(\d*\.?\d+)px\b/g

function reportedByCssRule(ctx, name) {
  const lines = new Set()
  for (const block of ctx.css())
    for (const d of block.decls)
      if (CSS_RULE_PROPS.test(d.prop) && !d.value.includes(`${name}(`) && [...d.value.matchAll(RAW_PX)].some((m) => Number(m[1]) >= 2)) lines.add(d.line)
  return lines
}

e.default = {
  check(ctx) {
    if (ctx.helpers['px-to-rem-build']) return
    const name = ctx.helpers['rem-function'].name
    const lines = reportedByCssRule(ctx, name)
    for (const re of PATTERNS)
      for (const f of findInScss(ctx, re, { strings: true })) {
        if (!/rem/.test(f.match[0])) continue
        if (functionRanges(f.code).some((r) => f.at >= r.start && f.at < r.end)) continue
        const line = ctx.lineOf(f.index)
        if (lines.has(line)) continue
        lines.add(line)
        const px = /^-?[\d.]+/.exec(f.match[0].replace(/^[^\d-]*/, ''))?.[0]
        ctx.report(line, `Convert with the project's helper, ${name}(${px ? `${px}px` : '...'}), instead of dividing by hand.`)
      }
  }
}

return Object.assign(e, {  }) })();
m[200] = (() => { const e = {};
const { literal } = m[5];
e.default = {
  check(ctx) {
    for (const el of ctx.elements('meta')) {
      const eq = (literal(el.attrs.get('http-equiv')) || '').trim().toLowerCase()
      if (eq === 'x-frame-options') ctx.report(el, 'X-Frame-Options in a meta tag is ignored; send it (or CSP frame-ancestors) as an HTTP header.')
      if (eq !== 'content-security-policy') continue
      const policy = (literal(el.attrs.get('content')) || '').toLowerCase()
      const ignored = ['frame-ancestors', 'report-uri', 'sandbox'].filter((d) => new RegExp(`(^|;)\\s*${d}(\\s|;|$)`).test(policy))
      if (ignored.length)
        ctx.report(el, `${ignored.join(', ')} in a CSP meta tag ${ignored.length > 1 ? 'are' : 'is'} ignored; send the policy as an HTTP header.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[201] = (() => { const e = {};
function codeOnly(s) {
  let out = ''
  let i = 0
  const blank = (end) => {
    out += s.slice(i, end).replace(/[^\n]/g, ' ')
    i = end
  }
  const upTo = (token, from, extra) => (s.indexOf(token, from) === -1 ? s.length : s.indexOf(token, from) + extra)
  while (i < s.length) {
    const c = s[i]
    if (c === '/' && s[i + 1] === '/' && s[i - 1] !== ':') blank(upTo('\n', i, 0))
    else if (c === '/' && s[i + 1] === '*') blank(upTo('*/', i + 2, 2))
    else if (s.startsWith('<!--', i)) blank(upTo('-->', i + 4, 3))
    else if (c === '"' || c === "'" || c === '`') {
      let j = i + 1
      while (j < s.length && s[j] !== c && (c === '`' || s[j] !== '\n')) j += s[j] === '\\' ? 2 : 1
      out += s.slice(i, j + 1)
      i = j + 1
    } else out += s[i++]
  }
  return out
}

const PATTERNS = [
  [/(?:^|[^.\w$]|\b(?:window|globalThis|self)\.)eval\s*\(/g, 'eval() runs a string as code; parse data with JSON.parse or call the function directly.'],
  [/\bnew\s+Function\s*\(/g, 'new Function() compiles a string to code; write the function in the source.'],
  [/\bset(?:Timeout|Interval)\s*\(\s*['"`]/g, 'A string passed to setTimeout or setInterval is evaluated as code; pass a function.']
]

e.default = {
  check(ctx) {
    const code = codeOnly(ctx.text)
    for (const [re, message] of PATTERNS) for (const m of code.matchAll(re)) ctx.report(ctx.lineOf(m.index + m[0].search(/eval|new|set/)), message)
  }
}

return Object.assign(e, {  }) })();
m[202] = (() => { const e = {};
function codeOnly(s) {
  let out = ''
  let i = 0
  const blank = (end) => {
    out += s.slice(i, end).replace(/[^\n]/g, ' ')
    i = end
  }
  const upTo = (token, from, extra) => (s.indexOf(token, from) === -1 ? s.length : s.indexOf(token, from) + extra)
  while (i < s.length) {
    const c = s[i]
    if (c === '/' && s[i + 1] === '/' && s[i - 1] !== ':') blank(upTo('\n', i, 0))
    else if (c === '/' && s[i + 1] === '*') blank(upTo('*/', i + 2, 2))
    else if (s.startsWith('<!--', i)) blank(upTo('-->', i + 4, 3))
    else if (c === '"' || c === "'" || c === '`') {
      let j = i + 1
      while (j < s.length && s[j] !== c && (c === '`' || s[j] !== '\n')) j += s[j] === '\\' ? 2 : 1
      out += s.slice(i, j + 1)
      i = j + 1
    } else out += s[i++]
  }
  return out
}

const RE = /\b(?:NEXT_PUBLIC|VITE|PUBLIC|NUXT_PUBLIC|REACT_APP|EXPO_PUBLIC|GATSBY)_[A-Z0-9_]*(?:SECRET|PRIVATE|PASSWORD|PASSWD)[A-Z0-9_]*/g

e.default = {
  check(ctx) {
    const code = codeOnly(ctx.text)
    for (const m of code.matchAll(RE))
      ctx.report(ctx.lineOf(m.index), `${m[0]} is a public (bundled) variable named like a secret; anything with that prefix is shipped to every browser.`)
  }
}

return Object.assign(e, {  }) })();
m[203] = (() => { const e = {};
function codeOnly(s) {
  let out = ''
  let i = 0
  const blank = (end) => {
    out += s.slice(i, end).replace(/[^\n]/g, ' ')
    i = end
  }
  const upTo = (token, from, extra) => (s.indexOf(token, from) === -1 ? s.length : s.indexOf(token, from) + extra)
  while (i < s.length) {
    const c = s[i]
    if (c === '/' && s[i + 1] === '/' && s[i - 1] !== ':') blank(upTo('\n', i, 0))
    else if (c === '/' && s[i + 1] === '*') blank(upTo('*/', i + 2, 2))
    else if (s.startsWith('<!--', i)) blank(upTo('-->', i + 4, 3))
    else if (c === '"' || c === "'" || c === '`') {
      let j = i + 1
      while (j < s.length && s[j] !== c && (c === '`' || s[j] !== '\n')) j += s[j] === '\\' ? 2 : 1
      out += s.slice(i, j + 1)
      i = j + 1
    } else out += s[i++]
  }
  return out
}

const STAR = /\.postMessage\([^;\n]*?,\s*['"`]\*['"`]\s*[,)]/g
const LISTEN = /\b(?:window|globalThis)\.addEventListener\(\s*['"`]message['"`]|\b(?:window|globalThis)\.onmessage\s*=|<svelte:window[^>]*\bon:?message\s*=/g

e.default = {
  check(ctx) {
    const code = codeOnly(ctx.text)
    for (const m of code.matchAll(STAR))
      ctx.report(ctx.lineOf(m.index), 'postMessage with targetOrigin "*" sends the data to any page in that window; name the exact origin.')
    if (/\.origin\b/.test(code)) return
    for (const m of code.matchAll(LISTEN))
      ctx.report(ctx.lineOf(m.index), 'A window message listener never checks event.origin; accept messages only from an exact allowlist.')
  }
}

return Object.assign(e, {  }) })();
m[204] = (() => { const e = {};
function codeOnly(s) {
  let out = ''
  let i = 0
  const blank = (end) => {
    out += s.slice(i, end).replace(/[^\n]/g, ' ')
    i = end
  }
  const upTo = (token, from, extra) => (s.indexOf(token, from) === -1 ? s.length : s.indexOf(token, from) + extra)
  while (i < s.length) {
    const c = s[i]
    if (c === '/' && s[i + 1] === '/' && s[i - 1] !== ':') blank(upTo('\n', i, 0))
    else if (c === '/' && s[i + 1] === '*') blank(upTo('*/', i + 2, 2))
    else if (s.startsWith('<!--', i)) blank(upTo('-->', i + 4, 3))
    else if (c === '"' || c === "'" || c === '`') {
      let j = i + 1
      while (j < s.length && s[j] !== c && (c === '`' || s[j] !== '\n')) j += s[j] === '\\' ? 2 : 1
      out += s.slice(i, j + 1)
      i = j + 1
    } else out += s[i++]
  }
  return out
}

const SAFE = /sanitize|dompurify|purify|escapeHtml|xss\(/i
const ATTRS = ['dangerouslysetinnerhtml', 'v-html', 'set:html']
const TEXT = [
  [/\{@html\s+([^}]*)\}/g, '{@html}'],
  [/\.(?:inner|outer)HTML\s*=(?!=)\s*([^;\n]*)/g, 'innerHTML'],
  [/\.insertAdjacentHTML\(\s*['"`][\w-]+['"`]\s*,\s*([^;\n]*)/g, 'insertAdjacentHTML'],
  [/\bdocument\.write(?:ln)?\(\s*([^;\n]*)/g, 'document.write'],
  [/\bbypassSecurityTrust(?:Html|Script|Style|Url|ResourceUrl)\(\s*([^;\n]*)/g, 'bypassSecurityTrust']
]
const literalOnly = (v) => /^\s*(?:(['"])(?:(?!\1)[^\\]|\\.)*\1|`[^`$]*`)\s*\)?\s*;?\s*$/.test(v)

e.default = {
  check(ctx) {
    for (const el of ctx.elements()) {
      if (el.component) continue
      for (const name of ATTRS) {
        const a = el.attrs.get(name)
        if (!a || (!a.dynamic && name !== 'v-html')) continue
        const v = a.value || ''
        if (SAFE.test(v) || literalOnly(v)) continue
        if (el.name === 'script' && /JSON\.stringify/.test(v)) continue
        ctx.report(el, `${a.raw} renders HTML from "${v.trim().slice(0, 40)}"; render it as text, or sanitize it with DOMPurify first.`)
      }
    }
    const code = codeOnly(ctx.text)
    for (const [re, sink] of TEXT)
      for (const m of code.matchAll(re)) {
        const v = m[1] || ''
        if (SAFE.test(v) || (sink !== 'bypassSecurityTrust' && literalOnly(v)) || /^\s*['"`]{2}\s*;?\s*$/.test(v)) continue
        ctx.report(
          ctx.lineOf(m.index),
          `${sink} with "${v.trim().slice(0, 40)}" can run injected script; use textContent or framework text, or sanitize with DOMPurify.`
        )
      }
  }
}

return Object.assign(e, {  }) })();
m[205] = (() => { const e = {};
const { literal, mayHave } = m[5];
const CDN =
  /^(?:https?:)?\/\/(?:cdn\.jsdelivr\.net|unpkg\.com|cdnjs\.cloudflare\.com|code\.jquery\.com|(?:stackpath|maxcdn)\.bootstrapcdn\.com|ajax\.googleapis\.com\/ajax\/libs)\//i
const VERSIONED = /@\d|\/\d+\.\d+(\.\d+)?\/|-\d+\.\d+(\.\d+)?(\.min)?\.(js|css)$/

e.default = {
  check(ctx) {
    for (const el of ctx.elements(['script', 'link'])) {
      if (el.spread) continue
      if (el.name === 'link' && !(literal(el.attrs.get('rel')) || '').toLowerCase().split(/\s+/).includes('stylesheet')) continue
      const url = literal(el.attrs.get(el.name === 'script' ? 'src' : 'href'))
      if (!url || !CDN.test(url.trim()) || !VERSIONED.test(url)) continue
      if (!mayHave(el, 'integrity'))
        ctx.report(el, `${url.trim().slice(0, 110)} loads from a CDN without integrity; add integrity="sha384-…" and crossorigin="anonymous", or self-host it.`)
      else if (!mayHave(el, 'crossorigin'))
        ctx.report(el, `${url.trim().slice(0, 110)} has integrity but no crossorigin; add crossorigin="anonymous" or the check fails.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[206] = (() => { const e = {};
function codeOnly(s) {
  let out = ''
  let i = 0
  const blank = (end) => {
    out += s.slice(i, end).replace(/[^\n]/g, ' ')
    i = end
  }
  const upTo = (token, from, extra) => (s.indexOf(token, from) === -1 ? s.length : s.indexOf(token, from) + extra)
  while (i < s.length) {
    const c = s[i]
    if (c === '/' && s[i + 1] === '/' && s[i - 1] !== ':') blank(upTo('\n', i, 0))
    else if (c === '/' && s[i + 1] === '*') blank(upTo('*/', i + 2, 2))
    else if (s.startsWith('<!--', i)) blank(upTo('-->', i + 4, 3))
    else if (c === '"' || c === "'" || c === '`') {
      let j = i + 1
      while (j < s.length && s[j] !== c && (c === '`' || s[j] !== '\n')) j += s[j] === '\\' ? 2 : 1
      out += s.slice(i, j + 1)
      i = j + 1
    } else out += s[i++]
  }
  return out
}

const RE = /\bwindow\.open\(\s*[^,()]+(?:\([^()]*\))?[^,()]*,\s*['"`]_blank['"`]\s*\)/g

function fixOf(code, m) {
  const before = /(?:^|[;{}>)\n])\s*$/.test(code.slice(0, m.index))
  const quote = /['"`](?=_blank)/.exec(m[0])[0]
  const at = m.index + m[0].length - 1
  const text = `, ${quote}noopener,noreferrer${quote}`
  return before
    ? { edits: [{ start: at, end: at, text }] }
    : { suggest: `${text.slice(2)} as the third argument; window.open then returns null, so check what uses the result` }
}

e.default = {
  fix: 'edit',
  check(ctx) {
    const code = codeOnly(ctx.text)
    for (const m of code.matchAll(RE))
      ctx.report(
        ctx.lineOf(m.index),
        'window.open(url, "_blank") gives the new page access to window.opener; add "noopener,noreferrer" as the third argument.',
        fixOf(code, m)
      )
  }
}

return Object.assign(e, {  }) })();
m[207] = (() => { const e = {};
const { literal } = m[5];
e.default = {
  check(ctx) {
    const canon = ctx.elements('link').filter((l) => (literal(l.attrs.get('rel')) || '').toLowerCase().split(/\s+/).includes('canonical'))
    for (const [i, l] of canon.entries()) {
      if (i > 0) {
        ctx.report(l, 'A second rel="canonical"; keep exactly one per page.')
        continue
      }
      const href = literal(l.attrs.get('href'))
      if (href === null || /\{\{|\$\{/.test(href)) continue
      if (!/^https?:\/\//i.test(href.trim())) ctx.report(l, `rel="canonical" href="${href}" is not an absolute URL; use https://… for the preferred address.`)
      else if (href.includes('#')) ctx.report(l, `rel="canonical" href="${href}" has a fragment; point at the page URL without #.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[208] = (() => { const e = {};
const { literal } = m[5];
const CODE = /^(x-default|[a-z]{2,3}(-[a-z]{4})?(-([a-z]{2}|\d{3}))?)$/i

e.default = {
  check(ctx) {
    for (const el of ctx.elements('link')) {
      const code = literal(el.attrs.get('hreflang'))
      if (code === null) continue
      const c = code.trim()
      if (!CODE.test(c))
        ctx.report(el, `hreflang="${c}" is not valid; use a language code with an optional region, such as "en", "en-GB", "pt-BR" or "x-default".`)
      else if (/-uk$/i.test(c)) ctx.report(el, `hreflang="${c}": the region code for the United Kingdom is GB ("en-GB").`)
      const href = literal(el.attrs.get('href'))
      if (href !== null && !/\{\{|\$\{/.test(href) && !/^https?:\/\//i.test(href.trim()))
        ctx.report(el, `hreflang link href="${href}" must be an absolute URL.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[209] = (() => { const e = {};
const { inner, literal } = m[5];
const REQUIRED = {
  BreadcrumbList: ['itemListElement'],
  Event: ['name', 'startDate', 'location'],
  JobPosting: ['title', 'description', 'datePosted', 'hiringOrganization', 'jobLocation|applicantLocationRequirements'],
  LocalBusiness: ['name', 'address'],
  Product: ['name', 'offers|review|aggregateRating'],
  QAPage: ['mainEntity'],
  Recipe: ['name', 'image'],
  SoftwareApplication: ['name', 'offers'],
  VideoObject: ['name', 'thumbnailUrl', 'uploadDate']
}

e.default = {
  check(ctx) {
    for (const el of ctx.elements('script')) {
      if ((literal(el.attrs.get('type')) || '').toLowerCase() !== 'application/ld+json') continue
      let data
      try {
        data = JSON.parse(inner(ctx, el) || '')
      } catch {
        continue
      }
      const items = [data].flat().flatMap((d) => (Array.isArray(d?.['@graph']) ? d['@graph'] : [d]))
      for (const item of items) {
        if (!item || typeof item !== 'object' || Object.keys(item).every((k) => k.startsWith('@'))) continue
        const type = [item['@type']].flat().find((t) => Object.hasOwn(REQUIRED, t))
        if (!type) continue
        const missing = REQUIRED[type].filter((p) => !p.split('|').some((k) => item[k] !== undefined && item[k] !== ''))
        if (missing.length)
          ctx.report(el, `${type} has no ${missing.map((p) => p.replaceAll('|', ' or ')).join(', ')}, which Google requires for a rich result.`)
      }
    }
  }
}

return Object.assign(e, {  }) })();
m[210] = (() => { const e = {};
const { literal } = m[5];
const RETIRED = new Set(['FAQPage', 'HowTo', 'ClaimReview', 'SpecialAnnouncement'])

function types(node, out) {
  if (Array.isArray(node)) for (const n of node) types(n, out)
  else if (node && typeof node === 'object') {
    for (const t of [].concat(node['@type'] || [])) out.add(String(t))
    for (const v of Object.values(node)) if (typeof v === 'object') types(v, out)
  }
  return out
}

e.default = {
  check(ctx) {
    for (const el of ctx.elements('script')) {
      if ((literal(el.attrs.get('type')) || '').toLowerCase() !== 'application/ld+json' || el.end === undefined) continue
      const open = ctx.text.indexOf('>', el.index)
      const close = ctx.text.lastIndexOf('<', el.end - 1)
      let data
      try {
        data = JSON.parse(ctx.text.slice(open + 1, close))
      } catch {
        continue
      }
      for (const t of types(data, new Set()))
        if (RETIRED.has(t)) ctx.report(el, `@type "${t}" no longer produces a rich result in Google Search; keep it only if another consumer needs it.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[211] = (() => { const e = {};
const { literal } = m[5];
e.default = {
  check(ctx) {
    for (const el of ctx.elements('script')) {
      if ((literal(el.attrs.get('type')) || '').toLowerCase() !== 'application/ld+json' || el.end === undefined) continue
      const open = ctx.text.indexOf('>', el.index)
      const close = ctx.text.lastIndexOf('<', el.end - 1)
      if (open === -1 || close <= open) continue
      const body = ctx.text.slice(open + 1, close).trim()
      if (!body || /\{\{|\{%|<%|\$\{|^\{\s*[A-Za-z_$][\w$.]*\s*\(/.test(body)) continue
      let data
      try {
        data = JSON.parse(body)
      } catch (err) {
        if (/^\{[^"{]/.test(body) && ctx.kind !== 'html') continue
        ctx.report(el, `JSON-LD is not valid JSON (${err.message.split('\n')[0]}); search engines drop it.`)
        continue
      }
      const items = Array.isArray(data) ? data : [data]
      if (!items.every((d) => d && typeof d === 'object' && /schema\.org/.test(JSON.stringify(d['@context'] ?? ''))))
        ctx.report(el, 'JSON-LD has no "@context": "https://schema.org".')
    }
  }
}

return Object.assign(e, {  }) })();
m[212] = (() => { const e = {};
const { isDocument, literal } = m[5];
const { isEmail } = m[98];
e.default = {
  check(ctx) {
    if (isEmail(ctx)) return
    if (!isDocument(ctx)) return
    const head = ctx.elements('head')[0]
    if (!head || head.spread) return
    if (/\{\{|\{%|<%|<\?/.test(ctx.text.slice(head.index, head.end ?? ctx.text.length))) return
    const meta = ctx.elements('meta').find((m) => (literal(m.attrs.get('name')) || '').toLowerCase() === 'description')
    if (!meta) ctx.report(head, 'The page has no <meta name="description">; summarise this page in one or two sentences.')
    else {
      const c = meta.attrs.get('content')
      if (!c || (!c.dynamic && !c.value.trim())) ctx.report(meta, '<meta name="description"> is empty.')
    }
  }
}

return Object.assign(e, {  }) })();
m[213] = (() => { const e = {};
const { literal } = m[5];
const KEYS = /^(og:image(:url|:secure_url)?|og:url|og:video(:url)?|og:audio|twitter:image)$/i

e.default = {
  check(ctx) {
    for (const el of ctx.elements('meta')) {
      const key = literal(el.attrs.get('property')) ?? literal(el.attrs.get('name'))
      if (!key || !KEYS.test(key.trim())) continue
      const content = literal(el.attrs.get('content'))
      if (content === null || /\{\{|\$\{/.test(content)) continue
      if (!/^https?:\/\//i.test(content.trim()))
        ctx.report(el, `${key} content="${content}" must be an absolute URL; social platforms do not resolve relative paths.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[214] = (() => { const e = {};
const { majorOf } = m[5];
const FROM_SOLID = /["'](?:solid-js|@solidjs\/)|@jsxImportSource\s+(?:solid-js|@solidjs\/)/
const FROM_REACT = /\bfrom\s*["'](?:react|preact)(?:\/[^"']*)?["']|@jsxImportSource\s+p?react/

function isSolid(ctx) {
  if (FROM_SOLID.test(ctx.text)) return true
  if (FROM_REACT.test(ctx.text)) return false
  return !(ctx.profile?.projects || []).some((p) => 'react' in (p.frameworks || {}) || 'preact' in (p.frameworks || {}))
}

const solidMajor = (ctx) => majorOf(ctx, 'solid') ?? (/["']@solidjs\/web["']/.test(ctx.text) ? 2 : 1)

return Object.assign(e, { isSolid, solidMajor }) })();
m[215] = (() => { const e = {};
const { closing, findInCode, splitArgs } = m[58];
const { solidMajor } = m[214];
e.default = {
  check(ctx) {
    if (solidMajor(ctx) < 2) return
    if (!/\bcreateEffect\b[^;]*from\s*["']solid-js["']/.test(ctx.text)) return
    for (const { match, index, code } of findInCode(ctx, /(?<![\w$.])createEffect\s*\(/g)) {
      const open = match.index + match[0].length - 1
      const end = closing(code, open)
      if (end !== -1 && splitArgs(code, open, end).length === 1)
        ctx.report(ctx.lineOf(index), 'createEffect needs two functions in Solid 2: one that reads the signals and one that acts on the value.')
    }
  }
}

return Object.assign(e, {  }) })();
m[216] = (() => { const e = {};
const { closing, findInCode } = m[58];
const { isSolid } = m[214];
e.default = {
  check(ctx) {
    if (!isSolid(ctx)) return
    const all = ctx.elements()
    for (const { match, index, code, offset } of findInCode(ctx, /(?:\(\)|\bprops)(?:\s*\??\.\s*[\w$]+)*\s*\??\.\s*map\s*\(/g)) {
      const end = closing(code, match.index + match[0].length - 1)
      if (end === -1) continue
      const inJsx = all.some((e) => e.contentStart !== undefined && e.contentStart <= index && e.end > index)
      if (inJsx && all.some((e) => e.index > index && e.index < end + offset))
        ctx.report(ctx.lineOf(index), 'map() rebuilds every row when the list changes; use <For each={…}>.')
    }
  }
}

return Object.assign(e, {  }) })();
m[217] = (() => { const e = {};
const { isSolid, solidMajor } = m[214];
const ALWAYS = { className: 'class', htmlFor: 'for' }
const SECOND = new Set([
  'tabIndex',
  'readOnly',
  'maxLength',
  'minLength',
  'autoFocus',
  'autoComplete',
  'colSpan',
  'rowSpan',
  'srcSet',
  'crossOrigin',
  'contentEditable',
  'inputMode',
  'spellCheck'
])

e.default = {
  fix: 'edit',
  check(ctx) {
    if (!isSolid(ctx)) return
    const two = solidMajor(ctx) >= 2
    for (const el of ctx.elements()) {
      if (el.component) continue
      for (const a of el.attrs.values()) {
        const name = ALWAYS[a.raw] || (two && SECOND.has(a.raw) ? a.raw.toLowerCase() : null)
        if (name)
          ctx.report(a, `${a.raw} is React's name; Solid uses the HTML attribute ${name}.`, {
            edits: [{ start: a.start, end: a.start + a.raw.length, text: name }]
          })
      }
    }
  }
}

return Object.assign(e, {  }) })();
m[218] = (() => { const e = {};
const { findInCode } = m[58];
const { isSolid } = m[214];
const PARAM =
  /(?:\bfunction\s+[A-Z][\w$]*\s*(?:<[^>()]*>)?\s*\(\s*\{|\b(?:const|let)\s+[A-Z][\w$]*\s*(?::[^=\n]+)?=\s*(?:<[^>()]*>\s*)?\(\s*\{[^()]*\)\s*(?::[^=\n]+)?=>)/g

e.default = {
  check(ctx) {
    if (!ctx.elements().length || !isSolid(ctx)) return
    for (const { index } of findInCode(ctx, PARAM))
      ctx.report(ctx.lineOf(index), 'Destructured props are read once and never update; take props and read props.name in the JSX.')
    for (const { index } of findInCode(ctx, /\b(?:const|let)\s*\{[^}]*\}\s*=\s*props\b(?!\s*[.[(])/g))
      ctx.report(ctx.lineOf(index), 'This copies the props once; read props.name where the value is used.')
  }
}

return Object.assign(e, {  }) })();
m[219] = (() => { const e = {};
const { findInRaw } = m[58];
const { isSolid, solidMajor } = m[214];
const NOW = {
  Suspense: 'Loading',
  SuspenseList: 'Reveal',
  ErrorBoundary: 'Errored',
  Index: '<For keyed={false}>',
  mergeProps: 'merge',
  splitProps: 'omit',
  unwrap: 'snapshot',
  onMount: 'onSettled',
  createSelector: 'createProjection',
  createResource: 'an async createMemo with <Loading>',
  createComputed: 'createMemo',
  batch: 'the default batching, or flush()',
  startTransition: 'isPending or an optimistic value',
  useTransition: 'isPending or an optimistic value',
  on: 'the first function of createEffect',
  onError: '<Errored>',
  catchError: '<Errored>',
  produce: 'the draft that a store setter receives',
  createMutable: 'createStore',
  observable: 'createEffect',
  indexArray: 'mapArray'
}
const ENTRY = { web: '@solidjs/web', store: 'solid-js', h: '@solidjs/h', html: '@solidjs/html', universal: '@solidjs/universal' }

e.default = {
  check(ctx) {
    if (!isSolid(ctx) || solidMajor(ctx) < 2) return
    for (const { match, index } of findInRaw(ctx, /\bimport\s+(?:type\s+)?(?:\{([^}]*)\}|[\w$*\s,]+)\s*from\s*["']solid-js(?:\/([\w-]+))?["']/g)) {
      const line = ctx.lineOf(index)
      if (match[2] && ENTRY[match[2]]) ctx.report(line, `solid-js/${match[2]} does not exist in Solid 2; import from ${ENTRY[match[2]]}.`)
      for (const part of (match[1] || '').split(',')) {
        const name = part
          .trim()
          .replace(/^type\s+/, '')
          .split(/\s+as\s+/)[0]
        if (Object.hasOwn(NOW, name)) ctx.report(line, `${name} was removed in Solid 2; use ${NOW[name]}.`)
      }
    }
    for (const el of ctx.elements()) {
      if (el.component) continue
      for (const a of el.attrs.values())
        if (a.raw === 'classList') ctx.report(a, 'classList was removed in Solid 2; pass the object to class.')
        else if (/^(?:use|attr|bool|on|oncapture):/.test(a.raw))
          ctx.report(
            a,
            `${a.raw} was removed in Solid 2; use ${/^use/.test(a.raw) ? 'a ref function' : /^on/.test(a.raw) ? 'onClick-style handlers or a ref function' : 'the plain attribute'}.`
          )
    }
  }
}

return Object.assign(e, {  }) })();
m[220] = (() => { const e = {};
const { closing, findInCode } = m[58];
const REQUEST = /(?<![\w$.])(?:fetch|axios(?:\s*\.\s*(?:get|post|put|patch|delete|request))?)\s*\(/
const SETTER = /(?<![\w$.])set[A-Z][\w$]*\s*\(|\.\s*then\s*\(\s*set[A-Z][\w$]*\s*[,)]/

function ownLevel(body) {
  let out = ''
  let i = 0
  while (i < body.length) {
    const arrow = /^=>\s*\{/.exec(body.slice(i, i + 40)) || /^function\b[^{]*\{/.exec(body.slice(i, i + 200))
    if (arrow) {
      const open = i + arrow[0].length - 1
      const end = closing(body, open)
      if (end > 0) {
        out += ' '.repeat(end - i)
        i = end
        continue
      }
    }
    out += body[i++]
  }
  return out
}

e.default = {
  check(ctx) {
    for (const f of findInCode(ctx, /(?<![\w$.])(?:React\s*\.\s*)?(?:useEffect|useLayoutEffect)\s*\(\s*(?:\(\s*\)|async\s*\(\s*\))\s*=>\s*\{/g)) {
      const open = f.match.index + f.match[0].length - 1
      const end = closing(f.code, open)
      if (end < 0) continue
      const body = f.code.slice(open + 1, end - 1)
      if (!REQUEST.test(body) || !SETTER.test(body)) continue
      if (/(?<![\w$.])return\s*(?:\(|function\b|[\w$]+\s*(?:;|$|\n))/.test(ownLevel(body))) continue
      ctx.report(ctx.lineOf(f.index), 'This effect fetches into state without a cleanup; ignore or abort stale responses, or use a loader or query library.')
    }
  }
}

return Object.assign(e, {  }) })();
m[221] = (() => { const e = {};
const { findInCode } = m[58];
const MUTATE = new RegExp(
  '(?:\\(\\s*(?:state|draft)\\b[^()]*\\)|(?<![\\w$.])(?:state|draft))\\s*=>\\s*\\(?\\s*(?:state|draft)\\b' +
    '(?:\\s*\\.\\s*[\\w$]+|\\s*\\[[^\\]]*\\])*' +
    '\\s*(?:\\.\\s*(?:push|pop|shift|unshift|splice|sort|reverse|fill|copyWithin|set|delete|add|clear)\\s*\\(|(?:[-+*/%]|\\?\\?|\\|\\||&&)?=(?![=>]))',
  'g'
)

e.default = {
  check(ctx) {
    if (!/\b(?:createSlice|createReducer|produce)\s*\(/.test(ctx.text)) return
    for (const f of findInCode(ctx, MUTATE))
      ctx.report(ctx.lineOf(f.index), 'This reducer arrow mutates the draft and returns a value; use a block body or void.')
  }
}

return Object.assign(e, {  }) })();
m[222] = (() => { const e = {};
const { findInCode } = m[58];
const locals = (pattern) =>
  pattern
    .split(',')
    .map((p) => p.split('=')[0].split(':').pop().trim())
    .filter((n) => /^[A-Za-z_$][\w$]*$/.test(n))

function templateUses(text, name) {
  const t = /<template[^>]*>([\s\S]*)<\/template>/.exec(text)?.[1] || ''
  const out = []
  const word = new RegExp(`(?<![\\w$.])${name}(?![\\w$])`, 'g')
  for (const m of t.matchAll(/\{\{([\s\S]*?)\}\}/g)) for (const w of m[1].matchAll(word)) out.push(/^\s*\(/.test(m[1].slice(w.index + name.length)))
  for (const m of t.matchAll(/\s(@|v-on:|:|v-[\w-]+)[\w.:[\]-]*\s*=\s*"([^"]*)"/g)) {
    const handler = m[1] === '@' || m[1] === 'v-on:'
    if (handler && m[2].trim() === name) out.push(true)
    else for (const w of m[2].matchAll(word)) out.push(/^\s*\(/.test(m[2].slice(w.index + name.length)))
  }
  return out
}

e.default = {
  check(ctx) {
    const stores = new Set()
    for (const f of findInCode(ctx, /(?:const|let)\s+([\w$]+)\s*=\s*use\w*Store\s*\(\s*\)/g)) stores.add(f.match[1])
    const sources = ['use\\w*Store\\s*\\(\\s*\\)', ...[...stores].map((s) => `${s}(?![\\w$.(])`)].join('|')
    for (const f of findInCode(ctx, new RegExp(`(?:const|let)\\s*\\{([^{}]*)\\}\\s*=\\s*(?:${sources})`, 'g'))) {
      const end = f.match.index + f.match[0].length
      const values = locals(f.match[1]).filter((name) => {
        const uses = []
        const word = new RegExp(`(?<![\\w$.])${name}(?![\\w$])`, 'g')
        for (const w of f.code.matchAll(word)) if (w.index < f.match.index || w.index >= end) uses.push(/^\s*\(/.test(f.code.slice(w.index + name.length)))
        return uses.concat(templateUses(ctx.text, name)).some((call) => !call)
      })
      if (values.length) ctx.report(ctx.lineOf(f.index), `${values.join(', ')} lose reactivity when destructured from the store; use storeToRefs().`)
    }
  }
}

return Object.assign(e, {  }) })();
m[223] = (() => { const e = {};
const { closing, findInCode } = m[58];
const FN =
  /(?:function\s+([\w$]+)\s*(?=\()|(?:const|let|var)\s+([\w$]+)\s*=\s*(?:async\s*)?(?=\()|(?:const|let|var)\s+([\w$]+)\s*=\s*(?:async\s+)?function\s*[\w$]*\s*(?=\())/g

function bodyBrace(code, paren) {
  const end = closing(code, paren)
  if (end < 0) return -1
  const m = /^\s*(?::[^={]*)?(=>)?\s*\{/.exec(code.slice(end, end + 200))
  return m ? end + m[0].length - 1 : -1
}

e.default = {
  check(ctx) {
    for (const f of findInCode(ctx, /(?<![\w$.])new\s+QueryClient\s*\(/g)) {
      const before = f.code.slice(Math.max(0, f.match.index - 80), f.match.index)
      if (/(?:useState|useRef|useMemo)\s*\(\s*(?:\(\s*\)\s*=>\s*(?:\{\s*return\s*)?)?$/.test(before)) continue
      let owner = null
      FN.lastIndex = 0
      for (const m of f.code.matchAll(FN)) {
        if (m.index >= f.match.index) break
        const brace = bodyBrace(f.code, m.index + m[0].length)
        if (brace < 0 || brace > f.match.index) continue
        const end = closing(f.code, brace)
        if (end > f.match.index) owner = m[1] || m[2] || m[3]
      }
      if (owner && /^(?:[A-Z]|use[A-Z])/.test(owner))
        ctx.report(ctx.lineOf(f.index), `${owner} creates a new QueryClient on every render; create it once with useState(() => new QueryClient()).`)
    }
  }
}

return Object.assign(e, {  }) })();
m[224] = (() => { const e = {};
const { closing, findInCode } = m[58];
e.default = {
  check(ctx) {
    for (const f of findInCode(ctx, /(?:const|let)\s*\{([^{}]*)\}\s*=\s*(useQuery|useInfiniteQuery|useSWR|useSWRInfinite)\s*\(/g)) {
      const names = f.match[1].split(',').map((p) => p.split(':')[0].split('=')[0].trim())
      if (names.some((n) => ['error', 'isError', 'status', '...rest'].includes(n) || n.startsWith('...'))) continue
      const open = f.match.index + f.match[0].length - 1
      const end = closing(f.code, open)
      if (end > 0 && /\b(?:throwOnError|useErrorBoundary)\s*:\s*(?!false)|\bsuspense\s*:\s*true/.test(f.code.slice(open, end))) continue
      ctx.report(ctx.lineOf(f.index), `${f.match[2]} result is read without its error; show an error state (error, isError or status).`)
    }
  }
}

return Object.assign(e, {  }) })();
m[225] = (() => { const e = {};
const { closing, findInCode } = m[58];
const CALLS =
  /(?<![\w$.])(?:useQuery|useInfiniteQuery|useSuspenseQuery|useSuspenseInfiniteQuery|queryOptions|infiniteQueryOptions|createQuery|createInfiniteQuery|injectQuery|prefetchQuery|fetchQuery|ensureQueryData)\s*\(/g
const GLOBALS = new Set(
  (
    'await async return const let var function new typeof instanceof void delete in of if else for while do switch case break continue try catch ' +
    'finally throw this super null undefined true false NaN Infinity window document globalThis self navigator location fetch console JSON Math ' +
    'Number String Boolean Object Array Promise Date URL Error encodeURIComponent decodeURIComponent setTimeout clearTimeout structuredClone ' +
    'string number boolean unknown any never object as satisfies keyof readonly import process'
  ).split(' ')
)

function exprEnd(code, i, limit) {
  let depth = 0
  for (; i < limit; i++) {
    const c = code[i]
    if ('([{'.includes(c)) depth++
    else if (')]}'.includes(c)) {
      if (depth === 0) return i
      depth--
    } else if (c === ',' && depth === 0) return i
  }
  return limit
}

const words = (s) => [...s.matchAll(/(?<![\w$.])[A-Za-z_$][\w$]*/g)].map((m) => m[0])

function moduleNames(code) {
  const out = new Set()
  for (const m of code.matchAll(/import\s+([^;]*?)\s+from\b/g)) for (const w of words(m[1].replace(/\bas\b/g, ' '))) out.add(w)
  for (const m of code.matchAll(/^(?:export\s+)?(?:default\s+)?(?:async\s+)?(?:const|let|var|function\*?|class)\s+([\w$]+)/gm)) out.add(m[1])
  return out
}

e.default = {
  check(ctx) {
    for (const f of findInCode(ctx, CALLS)) {
      const open = f.match.index + f.match[0].length - 1
      const end = closing(f.code, open)
      if (end < 0) continue
      const body = f.code.slice(open + 1, end - 1)
      const keyAt = /(?<![\w$])queryKey\s*:\s*/.exec(body)
      const fnAt = /(?<![\w$])queryFn\s*:\s*/.exec(body)
      if (!keyAt || !fnAt) continue
      const base = open + 1
      const keyStart = base + keyAt.index + keyAt[0].length
      const key = f.code.slice(keyStart, exprEnd(f.code, keyStart, end - 1))
      if (/^[\w$]+$/.test(key.trim())) continue
      const fnStart = base + fnAt.index + fnAt[0].length
      const fn = f.code.slice(fnStart, exprEnd(f.code, fnStart, end - 1))
      const arrow =
        /^(?:async\s+)?(\([^()]*(?:\([^()]*\)[^()]*)*\)|[\w$]+)\s*(?::[^=]*)?=>/.exec(fn.trim()) ||
        /^(?:async\s+)?function\s*[\w$]*\s*\(([^()]*)\)/.exec(fn.trim())
      if (!arrow) continue
      const fnBody = fn.trim().slice(arrow[0].length)
      const local = new Set([...words(arrow[1]), ...moduleNames(f.code)])
      for (const m of fnBody.matchAll(/(?:const|let|var)\s+([^=;]+?)\s*=/g)) for (const w of words(m[1])) local.add(w)
      for (const m of fnBody.matchAll(/\(([^()]*)\)\s*(?::[^=]*)?=>|([\w$]+)\s*=>|function\s*[\w$]*\s*\(([^()]*)\)|catch\s*\(([^()]*)\)/g))
        for (const w of words(m[1] || m[2] || m[3] || m[4] || '')) local.add(w)
      const missing = new Set()
      for (const m of fnBody.matchAll(/(?<![\w$.])[A-Za-z_$][\w$]*/g)) {
        const name = m[0]
        const after = fnBody.slice(m.index + name.length)
        if (GLOBALS.has(name) || local.has(name) || /^[A-Z]/.test(name) || (name === '$' && after[0] === '{')) continue
        if (/^\s*\(/.test(after) || /^\s*:(?!:)/.test(after)) continue
        if (new RegExp(`(?<![\\w$.])${name.replace(/\$/g, '\\$')}(?![\\w$])`).test(key)) continue
        missing.add(name)
      }
      if (missing.size)
        ctx.report(
          ctx.lineOf(f.offset + fnStart),
          `queryFn reads ${[...missing].join(', ')}, which the queryKey does not include; add ${missing.size > 1 ? 'them' : 'it'} to the key.`
        )
    }
  }
}

return Object.assign(e, {  }) })();
m[226] = (() => { const e = {};
const { findInCode } = m[58];
e.default = {
  check(ctx) {
    for (const f of findInCode(ctx, /(?<![\w$.])(useQuery|useInfiniteQuery|useSuspenseQuery|useSuspenseInfiniteQuery|useIsFetching)\s*\(\s*["'`[]/g))
      ctx.report(ctx.lineOf(f.index), `${f.match[1]}(key, fn) is the v4 form; pass one object: ${f.match[1]}({ queryKey, queryFn }).`)
    for (const f of findInCode(ctx, /(?<![\w$.])useMutation\s*\(\s*(?:async\s+)?(?:\([^()]*\)|[\w$]+)\s*=>/g))
      ctx.report(ctx.lineOf(f.index), 'useMutation(fn) is the v4 form; pass one object: useMutation({ mutationFn }).')
  }
}

return Object.assign(e, {  }) })();
m[227] = (() => { const e = {};
const { findInRaw } = m[58];
e.default = {
  check(ctx) {
    for (const f of findInRaw(ctx, /import\s*\{[^}]*\b(?:legacy_)?createStore\b[^}]*\}\s*from\s*(["'])redux\1/g))
      ctx.report(ctx.lineOf(f.index), 'createStore from redux is legacy; use configureStore from @reduxjs/toolkit.')
  }
}

return Object.assign(e, {  }) })();
m[228] = (() => { const e = {};
const { closing, findInCode, splitArgs } = m[58];
const ARROW = /^(?:async\s+)?(?:\([^()]*\)|[\w$]+)\s*=>\s*/
const FRESH = /^(?:\(\s*\{|\[|\{\s*return\s*[[{])/
const DERIVED = /\.\s*(?:filter|map|toSorted|toReversed)\s*\(/

e.default = {
  check(ctx) {
    for (const f of findInCode(ctx, /(?<![\w$.])(use\w*Selector|use\w*Store)\s*\(/g)) {
      const open = f.match.index + f.match[0].length - 1
      const end = closing(f.code, open)
      if (end < 0) continue
      const args = splitArgs(f.code, open, end)
      if (args.length !== 1) continue
      const sel = f.code.slice(args[0].start, args[0].end).trim()
      const arrow = ARROW.exec(sel)
      if (!arrow) continue
      const body = sel.slice(arrow[0].length)
      if (!FRESH.test(body) && !(body[0] !== '{' && DERIVED.test(body))) continue
      const redux = /Selector$/.test(f.match[1])
      ctx.report(
        ctx.lineOf(f.index),
        redux
          ? `This ${f.match[1]} selector returns a new value on every call; select fields one by one, pass shallowEqual or use createSelector.`
          : `This ${f.match[1]} selector returns a new object or array; wrap it in useShallow or select one value per call.`
      )
    }
  }
}

return Object.assign(e, {  }) })();
m[229] = (() => { const e = {};
const { closing, findInCode } = m[58];
e.default = {
  check(ctx) {
    for (const f of findInCode(ctx, /\$effect(?:\.pre)?\s*\(\s*\(\s*\)\s*=>\s*/g)) {
      const states = new Set([...f.code.matchAll(/(?:let|const)\s+([\w$]+)\s*(?::[^=]+)?=\s*\$state(?:\.raw)?\s*\(/g)].map((m) => m[1]))
      if (states.size === 0) continue
      const start = f.match.index + f.match[0].length
      let inner
      if (f.code[start] === '{') {
        const end = closing(f.code, start)
        if (end < 0) continue
        inner = f.code.slice(start + 1, end - 1)
      } else {
        const end = closing(f.code, f.code.indexOf('(', f.match.index))
        if (end < 0) continue
        inner = f.code.slice(start, end - 1).trim()
        while (inner.startsWith('(') && closing(inner, 0) === inner.length) inner = inner.slice(1, -1).trim()
      }
      const statements = inner
        .split(/[;\n]/)
        .map((s) => s.trim())
        .filter(Boolean)
      if (statements.length === 0) continue
      const targets = statements.map((s) => /^([\w$]+)\s*=(?!=)\s*\S/.exec(s)?.[1])
      if (targets.every((t) => t && states.has(t)))
        ctx.report(ctx.lineOf(f.index), `This $effect only copies a computed value into ${[...new Set(targets)].join(', ')}; declare it with $derived instead.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[230] = (() => { const e = {};
const STATEFUL = /<(?:input|textarea|select)\b|\bbind:|<[A-Z][\w.]*[\s/>]|\b(?:transition|in|out|animate):/

function balanced(text, open) {
  let depth = 0
  for (let i = open; i < text.length; i++) {
    if (text[i] === '{') depth++
    else if (text[i] === '}' && --depth === 0) return i
  }
  return -1
}

function body(text, from) {
  const re = /\{#each\b|\{\/each\s*\}/g
  re.lastIndex = from
  let depth = 1
  for (const m of text.matchAll(re)) {
    depth += m[0].startsWith('{#') ? 1 : -1
    if (depth === 0) return text.slice(from, m.index)
  }
  return text.slice(from)
}

e.default = {
  check(ctx) {
    const text = ctx.text
    const re = /\{#each\s/g
    for (const m of text.matchAll(re)) {
      const close = balanced(text, m.index)
      if (close < 0) continue
      const head = text.slice(m.index + 6, close).trim()
      const as = head.search(/\sas\s/)
      if (as < 0) continue
      const iterable = head.slice(0, as).trim()
      let rest = head.slice(as + 4).trim()
      const keyed = /\(([^()]*)\)\s*$/.exec(rest)
      const key = keyed ? keyed[1].trim() : null
      if (keyed) rest = rest.slice(0, keyed.index).trim()
      const index = /,\s*([\w$]+)\s*$/.exec(rest)?.[1]
      if (key !== null) {
        if (index && key === index) ctx.report(ctx.lineOf(m.index), `The key (${key}) is the index; key the block by a unique id from the data.`)
        continue
      }
      if (/^(?:\[|Array\s*\(|Array\.from\s*\(|new\s+Array\b)/.test(iterable) || /^_\s*(?:,|$)/.test(rest)) continue
      if (STATEFUL.test(body(text, close + 1))) ctx.report(ctx.lineOf(m.index), 'This each block holds state but has no key; add (item.id) after the as part.')
    }
  }
}

return Object.assign(e, {  }) })();
m[231] = (() => { const e = {};
const { findInRaw } = m[58];
function kitMajor(profile) {
  for (const p of profile?.projects || []) {
    const v = p.frameworks?.sveltekit || p.frameworks?.['@sveltejs/kit']
    if (v) return Number.parseInt(String(v).replace(/^[^\d]*/, ''), 10)
  }
  return null
}

e.default = {
  check(ctx) {
    const major = kitMajor(ctx.profile)
    if (major !== null && major < 2) return
    for (const f of findInRaw(ctx, /(?:\bfrom\s*|\bimport\s*\(\s*)(["'])\$app\/stores\1/g))
      ctx.report(ctx.lineOf(f.index), "Import page, navigating and updated from '$app/state' (no $ prefix); $app/stores is removed in SvelteKit 3.")
  }
}

return Object.assign(e, {  }) })();
m[232] = (() => { const e = {};
e.default = {
  check(ctx) {
    for (const form of ctx.elements('form')) {
      if (form.spread || form.attrs.has('method') || form.attrs.has('action')) continue
      if (!form.attrs.has('onsubmit')) continue
      const fields = ctx.elements().filter((e) => e.index > form.index && (form.end === undefined || e.index < form.end) && e.attrs.has('name'))
      if (fields.length > 0) ctx.report(form, 'This form works only with JavaScript; give it method="POST" and an action, and enhance it with use:enhance.')
    }
  }
}

return Object.assign(e, {  }) })();
m[233] = (() => { const e = {};
const PAGE = /(?:^|\/)src\/routes\/(?:.*\/)?\+page(?:@[^/]*)?\.svelte$/
const HAS_TITLE = /<title[\s>]|<[A-Z][\w.]*\b[^>]*\btitle\s*=|<[A-Z][\w.]*\b[^>]*\{title\}|<(?:[\w.]*(?:Seo|SEO|Head|Meta)[\w.]*)[\s/>]/

function layoutsAbove(file) {
  const parts = file.split('/')
  const routes = parts.lastIndexOf('routes')
  const out = []
  for (let i = parts.length - 1; i > routes; i--) out.push(`${parts.slice(0, i).join('/')}/+layout.svelte`)
  return out
}

e.default = {
  check(ctx) {
    for (const f of ctx.files) {
      if (f.kind !== 'svelte' || !PAGE.test(f.path)) continue
      const text = ctx.read(f.path)
      if (HAS_TITLE.test(text)) continue
      const markup = text.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/g, '').trim()
      if (!markup || (/^<([A-Z][\w.]*)\b[\s\S]*(?:\/>|<\/\1\s*>)$/.test(markup) && !/^<([A-Z][\w.]*)\b[^>]*\/>\s*</.test(markup))) continue
      const fromData = layoutsAbove(f.path).some((l) => {
        const layout = ctx.read(l)
        return /<title[^>]*>[^<]*\{[^}]+\}[^<]*<\/title>/.test(layout) || /<(?:[\w.]*(?:Seo|SEO|Head|Meta)[\w.]*)[\s/>]/.test(layout)
      })
      if (!fromData)
        ctx.report(
          { file: f.path, line: 1 },
          'This page sets no <title>; add <svelte:head><title>…</title></svelte:head> so the route announcement and tab name the page.'
        )
    }
  }
}

return Object.assign(e, {  }) })();
m[234] = (() => { const e = {};
const { blank } = m[58];
const ROUTE = /^(.*\/)?(src\/routes\/(?:.*\/)?)\+(?:page|layout)(?:@[^/]*)?\.svelte$/
const SERVER_CODE = /(?:\.server|\/\+server|\/server\/[^/]+)\.[jt]s$/

const NOT_FUNCTION = /(?:^|[^\w$.])(?:if|for|while|switch|catch|with)\s*$/

function scopes(code) {
  const depth = new Int16Array(code.length + 1)
  const fn = new Uint8Array(code.length + 1)
  const stack = []
  let inFn = 0
  for (let i = 0; i < code.length; i++) {
    const c = code[i]
    depth[i] = stack.length
    fn[i] = inFn > 0 ? 1 : 0
    if (c === '{' || c === '(' || c === '[') {
      let isFn = false
      if (c === '{') {
        const before = code.slice(Math.max(0, i - 200), i).trimEnd()
        if (before.endsWith('=>')) isFn = true
        else if (before.endsWith(')')) {
          let d = 0
          let k = before.length - 1
          for (; k >= 0; k--) {
            if (before[k] === ')') d++
            else if (before[k] === '(' && --d === 0) break
          }
          isFn = k >= 0 && !NOT_FUNCTION.test(before.slice(0, k))
        }
      }
      stack.push(isFn)
      if (isFn) inFn++
    } else if (c === '}' || c === ')' || c === ']') {
      if (stack.pop()) inFn--
    }
  }
  return { depth, fn }
}

function candidates(files) {
  const out = new Set()
  for (const f of files) {
    const m = ROUTE.exec(f.path)
    if (m) {
      const dir = `${m[1] || ''}${m[2]}`
      for (const base of ['+page.server', '+layout.server', '+server']) for (const ext of ['.js', '.ts']) out.add(`${dir}${base}${ext}`)
      for (const ext of ['.js', '.ts']) out.add(`${m[1] || ''}src/hooks.server${ext}`)
    }
    if (SERVER_CODE.test(f.path)) out.add(f.path)
  }
  return out
}

e.default = {
  check(ctx) {
    for (const file of candidates(ctx.files)) {
      const raw = ctx.read(file)
      if (!raw) continue
      const code = blank(raw)
      const { depth, fn } = scopes(code)
      const lineOf = (i) => code.slice(0, i).split('\n').length
      const decl = /(?:^|[;\n])[ \t]*(?:export\s+)?(let|const)\s+([\w$]+)\s*(?::[^=\n]+)?=?\s*([^\n;]*)/g
      for (const m of code.matchAll(decl)) {
        const at = m.index + m[0].search(/\S/)
        if (depth[at] !== 0) continue
        const [, kind, name, init] = m
        if (kind === 'const' && !/^(?:\[|\{)/.test(init.trim())) continue
        const write =
          kind === 'let'
            ? new RegExp(`(?<![\\w$.])${name}\\s*(?:[-+*/]?=(?!=)|\\+\\+|--)|(?:\\+\\+|--)${name}(?![\\w$])`, 'g')
            : new RegExp(`(?<![\\w$.])${name}\\s*(?:\\.\\s*(?:push|unshift|splice)\\s*\\(|(?:\\.[\\w$]+|\\[[^\\]]+\\])\\s*=(?!=))`, 'g')
        for (const w of code.matchAll(write)) {
          if (!fn[w.index]) continue
          ctx.report(
            { file, line: lineOf(at) },
            `${name} is module state on the server, shared by every user and request; keep request data inside load/actions or in a database.`
          )
          break
        }
      }
    }
  }
}

return Object.assign(e, {  }) })();
m[235] = (() => { const e = {};
const { findInCode } = m[58];
function svelteMajor(profile) {
  for (const p of profile?.projects || []) {
    const v = p.frameworks?.svelte
    if (v) return Number.parseInt(String(v).replace(/^[^\d]*/, ''), 10)
  }
  return null
}

function depthAt(code, at) {
  let d = 0
  for (let i = 0; i < at; i++) {
    if ('{(['.includes(code[i])) d++
    else if ('})]'.includes(code[i])) d--
  }
  return d
}

const SCRIPT = [
  [/(?<![\w$.])export\s+let\s/g, 'export let is Svelte 4 syntax; use let { name } = $props().'],
  [/(?:^|[;}\n])[ \t]*\$:/g, '$: is Svelte 4 syntax; use $derived, or an event handler for side effects.'],
  [/\$\$(?:props|restProps)\b/g, '$$props and $$restProps are Svelte 4 syntax; use let { a, ...rest } = $props().']
]

e.default = {
  check(ctx) {
    const major = svelteMajor(ctx.profile)
    if (major !== null && major < 5) return
    for (const [re, message] of SCRIPT)
      for (const f of findInCode(ctx, re)) {
        if (message.startsWith('$:') && depthAt(f.code, f.match.index) !== 0) continue
        ctx.report(ctx.lineOf(f.index + f.match[0].search(/\S/)), message)
      }
    for (const el of ctx.elements()) {
      if (el.name === 'slot') ctx.report(el, '<slot> is Svelte 4 syntax; render a snippet with {@render children?.()}.')
      if (el.name === 'svelte:component') ctx.report(el, '<svelte:component> is not needed in Svelte 5; render the component variable directly.')
      for (const a of el.attrs.values())
        if (/^on:/.test(a.raw)) ctx.report(a.line, `${a.raw.split('|')[0]} is Svelte 4 syntax; use ${a.raw.split('|')[0].replace(':', '')}={...}.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[236] = (() => { const e = {};
const { closing, findInCode, splitArgs } = m[58];
function depths(code) {
  const out = new Int16Array(code.length + 1)
  let d = 0
  for (let i = 0; i < code.length; i++) {
    out[i] = d
    if ('{(['.includes(code[i])) d++
    else if ('})]'.includes(code[i])) d--
  }
  return out
}

function propNames(code, open) {
  const end = closing(code, open)
  if (end < 0) return []
  return splitArgs(code, open, end)
    .map(({ start, end: e }) =>
      code
        .slice(start, e)
        .trim()
        .replace(/=[\s\S]*$/, '')
        .trim()
    )
    .map((item) => (item.startsWith('...') ? item.slice(3) : item.includes(':') ? item.split(':')[1] : item).trim())
    .filter((n) => /^[\w$]+$/.test(n))
}

e.default = {
  check(ctx) {
    for (const f of findInCode(ctx, /(?:let|const)\s*\{(?=[^;]*\}\s*(?::[^=]+)?=\s*\$props\s*\()/g)) {
      const names = propNames(f.code, f.match.index + f.match[0].length - 1)
      if (names.length === 0) continue
      const words = new RegExp(`(?<![\\w$.])(?:${names.map((n) => n.replace(/\$/g, '\\$')).join('|')})(?![\\w$])(?!\\s*:)`)
      const depth = depths(f.code)
      const decl = /(?:^|[;\n])[ \t]*(?:let|const)\s+([\w$]+)\s*(?::[^=\n]+)?=\s*([^\n;]+)/g
      for (const m of f.code.matchAll(decl)) {
        const at = m.index + m[0].search(/(?:let|const)/)
        if (depth[at] !== 0) continue
        const init = m[2].trim()
        if (/^(?:initial|default)(?:[A-Z_$]|$)/.test(m[1])) continue
        const lineStart = f.raw.lastIndexOf('\n', at - 1)
        const above = f.raw.slice(f.raw.lastIndexOf('\n', lineStart - 1) + 1, lineStart)
        if (/svelte-ignore[^\n]*state_referenced_locally/.test(above)) continue
        if (/^\$(?:derived|state|props|bindable)\b/.test(init) || /^(?:async\s+)?(?:function\b|\([^)]*\)\s*=>|[\w$]+\s*=>)/.test(init)) continue
        if (words.test(init)) ctx.report(ctx.lineOf(f.offset + at), `${m[1]} reads a prop once; wrap the value in $derived(...) so it follows the prop.`)
      }
    }
  }
}

return Object.assign(e, {  }) })();
m[237] = (() => { const e = {};
const { closing, findInCode } = m[58];
e.default = {
  check(ctx) {
    for (const f of findInCode(ctx, /(?<![\w$.])(?:\$effect(?:\.pre)?|onMount)\s*\(/g)) {
      const open = f.match.index + f.match[0].length - 1
      const end = closing(f.code, open)
      if (end < 0) continue
      const re = /(?<![\w$.])(window|document)\s*\.\s*addEventListener\s*\(\s*["'`]/g
      re.lastIndex = open
      for (const m of f.code.matchAll(re)) {
        if (m.index >= end) break
        ctx.report(ctx.lineOf(f.offset + m.index), `Use <svelte:${m[1]} on...={handler} /> instead of ${m[1]}.addEventListener in a lifecycle callback.`)
      }
    }
  }
}

return Object.assign(e, {  }) })();
m[238] = (() => { const e = {};
const { literalClasses, splitClass } = m[197];
const SETS = {
  display: ['block', 'inline-block', 'inline', 'flex', 'inline-flex', 'grid', 'inline-grid', 'hidden', 'contents', 'table', 'flow-root', 'list-item'],
  position: ['static', 'fixed', 'absolute', 'relative', 'sticky'],
  'font-weight': ['font-thin', 'font-extralight', 'font-light', 'font-normal', 'font-medium', 'font-semibold', 'font-bold', 'font-extrabold', 'font-black'],
  'text-size': ['text-xs', 'text-sm', 'text-lg', 'text-xl', 'text-2xl', 'text-3xl', 'text-4xl', 'text-5xl', 'text-6xl', 'text-7xl', 'text-8xl', 'text-9xl'],
  direction: ['flex-row', 'flex-col', 'flex-row-reverse', 'flex-col-reverse'],
  items: ['items-start', 'items-end', 'items-center', 'items-baseline', 'items-stretch'],
  justify: ['justify-start', 'justify-end', 'justify-center', 'justify-between', 'justify-around', 'justify-evenly', 'justify-stretch', 'justify-normal']
}
const BY_TOKEN = new Map()
for (const [group, list] of Object.entries(SETS)) for (const t of list) BY_TOKEN.set(t, group)
const PREFIXES = [
  'min-w',
  'min-h',
  'max-w',
  'max-h',
  'gap-x',
  'gap-y',
  'size',
  'gap',
  'opacity',
  'px',
  'py',
  'pt',
  'pr',
  'pb',
  'pl',
  'ps',
  'pe',
  'mx',
  'my',
  'mt',
  'mr',
  'mb',
  'ml',
  'ms',
  'me',
  'p',
  'm',
  'w',
  'h',
  'z'
]
const PREFIX = new RegExp(`^-?(${PREFIXES.join('|')})-(?!\\(|\\[--)`)

function group(utility) {
  if (BY_TOKEN.has(utility)) return BY_TOKEN.get(utility)
  if (/^rounded(?:-(?:none|xs|sm|md|lg|xl|2xl|3xl|4xl|full))?$/.test(utility)) return 'rounded'
  const m = PREFIX.exec(utility)
  return m ? m[1] : null
}

e.default = {
  check(ctx) {
    for (const el of ctx.elements()) {
      const cls = literalClasses(el)
      if (!cls || cls.length < 2) continue
      const seen = new Map()
      for (const c of cls) {
        const { variants, utility } = splitClass(c)
        const g = group(utility)
        if (!g) continue
        const key = `${variants}|${g}`
        const prev = seen.get(key)
        if (prev && prev !== c) {
          ctx.report(el, `"${prev}" and "${c}" set the same property; keep one (the winner depends on CSS order, not class order).`)
          break
        }
        seen.set(key, c)
      }
    }
  }
}

return Object.assign(e, {  }) })();
m[239] = (() => { const e = {};
const { literalClasses, splitClass } = m[197];
const HIDES = new Set(['opacity-0', 'invisible', 'hidden', 'sr-only'])
const SHOWS = /^(?:opacity-100|visible|block|flex|inline|inline-block|inline-flex|grid|not-sr-only)$/

e.default = {
  check(ctx) {
    for (const el of ctx.elements()) {
      const cls = literalClasses(el)
      if (!cls?.some((c) => HIDES.has(c))) continue
      const parts = cls.map(splitClass)
      const hoverShow = parts.find((p) => /(?:^|:)(?:group-|peer-)?hover(?:\/[\w-]+)?:$/.test(p.variants) && SHOWS.test(p.utility))
      if (!hoverShow) continue
      if (parts.some((p) => /focus/.test(p.variants))) continue
      ctx.report(el, `"${hoverShow.variants}${hoverShow.utility}" reveals this only on hover; add the matching focus-within: or focus-visible: class.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[240] = (() => { const e = {};
const { literalClasses, splitClass } = m[197];
e.default = {
  check(ctx) {
    for (const el of ctx.elements()) {
      const cls = literalClasses(el)
      if (!cls) continue
      const parts = cls.map(splitClass)
      if (parts.some((p) => /motion-reduce:/.test(p.variants))) continue
      const bad = parts.find((p) => /^animate-(?!spin$|none$)/.test(p.utility) && !/motion-safe:/.test(p.variants))
      if (bad) ctx.report(el, `${bad.variants}${bad.utility} ignores reduced motion; write motion-safe:${bad.utility} or add motion-reduce:animate-none.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[241] = (() => { const e = {};
const ROOTS = [
  'bg',
  'text',
  'border',
  'border-[trblxyse]',
  'ring',
  'outline',
  'fill',
  'stroke',
  'from',
  'via',
  'to',
  'shadow',
  'decoration',
  'accent',
  'caret',
  'divide',
  'placeholder',
  'p[xytrblse]?',
  'm[xytrblse]?',
  'w',
  'h',
  'size',
  'min-w',
  'min-h',
  'max-w',
  'max-h',
  'gap',
  'gap-[xy]',
  'space-[xy]',
  'grid-cols',
  'grid-rows',
  'col-span',
  'row-span',
  'top',
  'right',
  'bottom',
  'left',
  'inset',
  'inset-[xy]',
  'z',
  'opacity',
  'rounded',
  'rounded-[trblse]{1,2}',
  'font',
  'leading',
  'tracking',
  'translate-[xy]',
  'rotate',
  'scale',
  'order',
  'basis',
  'columns',
  'aspect',
  'line-clamp',
  'duration',
  'delay',
  'blur',
  'col-start',
  'col-end',
  'row-start',
  'row-end'
]
const FRAGMENT = new RegExp(`(?:^|[\\s"'\`{(?:])(?:[\\w-]+:)*-?(?:${ROOTS.join('|')})-(?:\\$\\{|\\{|["'\`]\\s*\\+)`)

e.default = {
  check(ctx) {
    for (const el of ctx.elements()) {
      for (const name of ['class', 'ngclass']) {
        const a = el.attrs.get(name)
        if (!a?.dynamic) continue
        if (!FRAGMENT.test(a.value)) continue
        ctx.report(a.line, `Tailwind cannot see a class built from parts ("${a.value.slice(0, 40)}"); map each case to a complete class.`)
        break
      }
    }
  }
}

return Object.assign(e, {  }) })();
m[242] = (() => { const e = {};
const { hasDep, lineOfMatch, majorOf, packages } = m[197];
const PREPROCESSORS = ['sass', 'sass-embedded', 'node-sass', 'less', 'stylus']

e.default = {
  check(ctx) {
    for (const p of packages(ctx)) {
      if ((majorOf(p.pkg, 'tailwindcss') ?? 0) < 4) continue
      for (const name of PREPROCESSORS)
        if (hasDep(p.pkg, name))
          ctx.report(
            { file: p.path, line: lineOfMatch(p.text, new RegExp(`"${name}"\\s*:`)) },
            `Tailwind 4 is not designed to run with ${name}; move the styles to plain CSS.`
          )
      for (const f of p.files.filter((x) => x.kind === 'scss' || x.kind === 'less')) {
        ctx
          .read(f.path)
          .split('\n')
          .forEach((line, i) => {
            if (/^\s*@(?:import\s+["']tailwindcss["']|tailwind\s)/.test(line))
              ctx.report({ file: f.path, line: i + 1 }, `Tailwind is loaded from a .${f.kind} file; make the entry a .css file.`)
          })
      }
    }
  }
}

return Object.assign(e, {  }) })();
m[243] = (() => { const e = {};
const { literalClasses } = m[197];
function visibleText(inner) {
  let out = ''
  let i = 0
  while (i < inner.length) {
    const c = inner[i]
    if (c === '<') {
      let depth = 0
      let q = null
      i++
      for (; i < inner.length; i++) {
        const d = inner[i]
        if (q) {
          if (d === q) q = null
        } else if (d === '"' || d === "'") q = d
        else if (d === '{') depth++
        else if (d === '}') depth--
        else if (d === '>' && depth === 0 && inner[i - 1] !== '=') break
      }
      i++
      continue
    }
    if (c === '{') return null
    out += c
    i++
  }
  return out.replace(/&nbsp;/g, ' ').trim()
}

e.default = {
  check(ctx) {
    for (const el of ctx.elements()) {
      const cls = literalClasses(el)
      if (!cls?.includes('hidden') || el.end === undefined) continue
      let control = el.parent
      while (control && !['button', 'a'].includes(control.name)) control = control.parent
      if (!control || control.component || control.spread || control.end === undefined) continue
      if (['aria-label', 'aria-labelledby', 'title'].some((n) => control.attrs.has(n))) continue
      const inner = ctx.text.slice(control.index, el.index) + ctx.text.slice(el.end, control.end)
      if (/\b(?:aria-label|aria-labelledby)\s*=|<title\b/.test(inner.slice(1))) continue
      const text = visibleText(inner)
      if (text === null || text !== '') continue
      ctx.report(el, `The ${control.name}'s only text is hidden (display: none), so it has no name; use sr-only (md:not-sr-only) instead of hidden.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[244] = (() => { const e = {};
const { literalClasses, splitClass } = m[197];
const ARBITRARY = /^-?[a-z][\w-]*-\[((?:#[0-9a-f]{3,8})|(?:(?:rgb|rgba|hsl|hsla|oklch|oklab)\([^\]]*\))|(?:-?\d*\.?\d+(?:px|rem|em|%)))\]$/i
const MIN = 3

e.default = {
  check(ctx) {
    const seen = new Map()
    for (const el of ctx.elements()) {
      const cls = literalClasses(el)
      if (!cls) continue
      for (const c of cls) {
        const m = ARBITRARY.exec(splitClass(c).utility)
        if (!m) continue
        const value = m[1].toLowerCase()
        if (!seen.has(value)) seen.set(value, { count: 0, line: el.line })
        seen.get(value).count++
      }
    }
    for (const [value, { count, line }] of seen)
      if (count >= MIN)
        ctx.report(line, `The arbitrary value [${value}] is used ${count} times in this file; define it once in @theme and use the generated utility.`)
  }
}

return Object.assign(e, {  }) })();
m[245] = (() => { const e = {};
const { lineOfMatch, majorOf, packages } = m[197];
const STYLES = new Set(['css', 'scss', 'less'])
const DIRECTIVE = /^\s*@tailwind\s+(base|components|utilities|variants|screens)\b/

e.default = {
  check(ctx) {
    for (const p of packages(ctx)) {
      if ((majorOf(p.pkg, 'tailwindcss') ?? 0) < 4) continue
      let config = false
      for (const f of p.files.filter((x) => STYLES.has(x.kind))) {
        const text = ctx.read(f.path)
        if (/@config\s/.test(text)) config = true
        text.split('\n').forEach((line, i) => {
          if (DIRECTIVE.test(line))
            ctx.report({ file: f.path, line: i + 1 }, `@tailwind ${DIRECTIVE.exec(line)[1]} does nothing in Tailwind 4; use @import "tailwindcss".`)
        })
      }
      if (config) continue
      for (const ext of ['js', 'cjs', 'mjs', 'ts']) {
        const file = p.dir ? `${p.dir}/tailwind.config.${ext}` : `tailwind.config.${ext}`
        const text = ctx.read(file)
        if (text)
          ctx.report(
            { file, line: lineOfMatch(text, /module\.exports|export default/) },
            `Tailwind 4 does not load ${file} by itself; add @config to the CSS entry or move the theme into @theme.`
          )
      }
    }
  }
}

return Object.assign(e, {  }) })();
m[246] = (() => { const e = {};
const { findInCode } = m[58];
const METHODS = 'click|dblClick|tripleClick|type|clear|keyboard|pointer|hover|unhover|tab|selectOptions|deselectOptions|upload|paste|copy|cut'

e.default = {
  check(ctx) {
    if (!/@testing-library\/user-event/.test(ctx.text)) return
    const names = new Set(['userEvent'])
    for (const { match } of findInCode(ctx, /\b(?:const|let)\s+([\w$]+)\s*=\s*userEvent\s*\.\s*setup\s*\(/g)) names.add(match[1])
    for (const { match } of findInCode(ctx, /\b(?:const|let)\s*\{([^}]*\buser\b[^}]*)\}\s*=\s*\w+\(/g))
      if (/\buser\b\s*(?:,|$)/.test(match[1].trim())) names.add('user')
    for (const { match, index, code } of findInCode(ctx, new RegExp(`(?<![\\w$.])(${[...names].join('|')})\\s*\\.\\s*(${METHODS})\\s*\\(`, 'g'))) {
      const before = code.slice(0, match.index).trimEnd()
      if (!/(?:^|[;{}])$/.test(before) && !/\n\s*$/.test(code.slice(0, match.index))) continue
      if (/(?:\b(?:await|return|void)|=>|[=(,[:?&|])$/.test(before)) continue
      ctx.report(ctx.lineOf(index), `${match[1]}.${match[2]}() returns a promise; await it, or the assertions run before the event.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[247] = (() => { const e = {};
function codeOnly(s) {
  let out = ''
  let i = 0
  const blank = (end) => {
    out += s.slice(i, end).replace(/[^\n]/g, ' ')
    i = end
  }
  const upTo = (token, from, extra) => (s.indexOf(token, from) === -1 ? s.length : s.indexOf(token, from) + extra)
  while (i < s.length) {
    const c = s[i]
    if (c === '/' && s[i + 1] === '/' && s[i - 1] !== ':') blank(upTo('\n', i, 0))
    else if (c === '/' && s[i + 1] === '*') blank(upTo('*/', i + 2, 2))
    else if (s.startsWith('<!--', i)) blank(upTo('-->', i + 4, 3))
    else if (c === '"' || c === "'" || c === '`') {
      let j = i + 1
      while (j < s.length && s[j] !== c && (c === '`' || s[j] !== '\n')) j += s[j] === '\\' ? 2 : 1
      out += s.slice(i, j + 1)
      i = j + 1
    } else out += s[i++]
  }
  return out
}

const PATTERNS = [
  [/\.waitForTimeout\s*\(/g, 'page.waitForTimeout() waits a fixed time; wait for a condition with a web-first assertion or locator.waitFor().'],
  [/\bcy\.wait\(\s*\d/g, 'cy.wait(<ms>) waits a fixed time; wait on a route alias (cy.wait("@save")) or an assertion.'],
  [/\bnew Promise\(\s*\(?\s*(\w+)\s*\)?\s*=>\s*setTimeout\(\s*\1\s*,\s*\d/g, 'A sleep in a test waits a fixed time; use fake timers or wait for a condition.']
]

e.default = {
  check(ctx) {
    const code = codeOnly(ctx.text)
    const isTest = /\b(?:describe|it|test)\s*\(|@playwright\/test|from ['"](?:vitest|@jest\/globals)['"]|\bcy\./.test(code)
    for (const [re, message] of PATTERNS) {
      if (re === PATTERNS[2][0] && !isTest) continue
      for (const m of code.matchAll(re)) ctx.report(ctx.lineOf(m.index), message)
    }
  }
}

return Object.assign(e, {  }) })();
m[248] = (() => { const e = {};
function codeOnly(s) {
  let out = ''
  let i = 0
  const blank = (end) => {
    out += s.slice(i, end).replace(/[^\n]/g, ' ')
    i = end
  }
  const upTo = (token, from, extra) => (s.indexOf(token, from) === -1 ? s.length : s.indexOf(token, from) + extra)
  while (i < s.length) {
    const c = s[i]
    if (c === '/' && s[i + 1] === '/' && s[i - 1] !== ':') blank(upTo('\n', i, 0))
    else if (c === '/' && s[i + 1] === '*') blank(upTo('*/', i + 2, 2))
    else if (s.startsWith('<!--', i)) blank(upTo('-->', i + 4, 3))
    else if (c === '"' || c === "'" || c === '`') {
      let j = i + 1
      while (j < s.length && s[j] !== c && (c === '`' || s[j] !== '\n')) j += s[j] === '\\' ? 2 : 1
      out += s.slice(i, j + 1)
      i = j + 1
    } else out += s[i++]
  }
  return out
}

const RE = /\b(?:describe|it|test|context|suite)\.only\s*\(|\b(?:fit|fdescribe)\s*\(/g

function fixOf(text, start) {
  const at = start + text.indexOf('.only')
  return { edits: [text.includes('.only') ? { start: at, end: at + 5, text: '' } : { start, end: start + 1, text: '' }] }
}

e.default = {
  fix: 'edit',
  check(ctx) {
    const code = codeOnly(ctx.text)
    for (const m of code.matchAll(RE))
      ctx.report(
        ctx.lineOf(m.index),
        `${m[0].replace(/\s*\($/, '')} runs only this test and silently skips the rest; remove it before committing.`,
        fixOf(m[0], m.index)
      )
  }
}

return Object.assign(e, {  }) })();
m[249] = (() => { const e = {};
function codeOnly(s) {
  let out = ''
  let i = 0
  const blank = (end) => {
    out += s.slice(i, end).replace(/[^\n]/g, ' ')
    i = end
  }
  const upTo = (token, from, extra) => (s.indexOf(token, from) === -1 ? s.length : s.indexOf(token, from) + extra)
  while (i < s.length) {
    const c = s[i]
    if (c === '/' && s[i + 1] === '/' && s[i - 1] !== ':') blank(upTo('\n', i, 0))
    else if (c === '/' && s[i + 1] === '*') blank(upTo('*/', i + 2, 2))
    else if (s.startsWith('<!--', i)) blank(upTo('-->', i + 4, 3))
    else if (c === '"' || c === "'" || c === '`') {
      let j = i + 1
      while (j < s.length && s[j] !== c && (c === '`' || s[j] !== '\n')) j += s[j] === '\\' ? 2 : 1
      out += s.slice(i, j + 1)
      i = j + 1
    } else out += s[i++]
  }
  return out
}

const RE =
  /\bexpect\(\s*await\s+[^;\n]*?\.(isVisible|isHidden|isEnabled|isDisabled|isChecked|isEditable|textContent|innerText|inputValue|getAttribute|count)\(/g
const BETTER = {
  isVisible: 'toBeVisible()',
  isHidden: 'toBeHidden()',
  isEnabled: 'toBeEnabled()',
  isDisabled: 'toBeDisabled()',
  isChecked: 'toBeChecked()',
  isEditable: 'toBeEditable()',
  textContent: 'toHaveText()',
  innerText: 'toHaveText()',
  inputValue: 'toHaveValue()',
  getAttribute: 'toHaveAttribute()',
  count: 'toHaveCount()'
}

e.default = {
  check(ctx) {
    const code = codeOnly(ctx.text)
    if (!/@playwright\/test/.test(code)) return
    for (const m of code.matchAll(RE))
      ctx.report(ctx.lineOf(m.index), `expect(await ….${m[1]}()) checks once; use await expect(locator).${BETTER[m[1]]}, which retries until it passes.`)
  }
}

return Object.assign(e, {  }) })();
m[250] = (() => { const e = {};
const { projectPath } = m[5];
const { parseMarkup } = m[1];
const ROOTS = ['', 'public/', 'static/', 'src/', 'src/assets/']

e.default = {
  check(ctx) {
    const done = new Set()
    for (const f of ctx.files) {
      if (!['html', 'jsx', 'astro', 'vue', 'svelte'].includes(f.kind)) continue
      const text = ctx.read(f.path)
      if (!/rel=["']manifest["']/.test(text)) continue
      for (const el of parseMarkup(text, f.kind).elements) {
        const href = el.attrs.get('href')
        if (el.name !== 'link' || el.attrs.get('rel')?.value !== 'manifest' || !href || href.dynamic || /^(?:https?:)?\/\//.test(href.value)) continue
        const name = href.value.replace(/^%[\w.]+%\/?|^\{\{.*?\}\}|^\.?\//, '').replace(/[?#].*$/, '')
        const folder = f.path.includes('/') ? f.path.slice(0, f.path.lastIndexOf('/') + 1) : ''
        const base = folder.replace(/(?:^|\/)src\/.*$/, (m) => (m.startsWith('/') ? '/' : ''))
        const file = [folder + name, ...ROOTS.map((r) => base + r + name), ...ROOTS.map((r) => r + name)].map(projectPath).find((p) => p && ctx.read(p))
        if (!file || done.has(file)) continue
        done.add(file)
        let manifest
        try {
          manifest = JSON.parse(ctx.read(file))
        } catch {
          ctx.report({ file, line: 1 }, 'The manifest is not valid JSON, so the browser ignores it.')
          continue
        }
        const sizes = (manifest.icons || []).flatMap((i) => (i.sizes === 'any' ? ['192x192', '512x512'] : String(i.sizes || '').split(/\s+/)))
        const missing = [
          manifest.name || manifest.short_name ? null : 'name',
          manifest.start_url ? null : 'start_url',
          ['standalone', 'fullscreen', 'minimal-ui'].includes(manifest.display) || manifest.display_override
            ? null
            : 'display (standalone, minimal-ui or fullscreen)',
          sizes.includes('192x192') ? null : 'a 192x192 icon',
          sizes.includes('512x512') ? null : 'a 512x512 icon'
        ].filter(Boolean)
        if (missing.length) ctx.report({ file, line: 1 }, `Browsers will not offer to install this app: the manifest lacks ${missing.join(', ')}.`)
      }
    }
  }
}

return Object.assign(e, {  }) })();
m[251] = (() => { const e = {};
const dirOf = (p) => (p.includes('/') ? p.slice(0, p.lastIndexOf('/')) : '')
const join = (dir, rel) => {
  const parts = []
  for (const part of `${dir}/${rel}`.split('/')) {
    if (!part || part === '.') continue
    if (part === '..' && parts.length && parts[parts.length - 1] !== '..') parts.pop()
    else parts.push(part)
  }
  return parts.join('/')
}

function parseJsonc(text) {
  let out = ''
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (c === '"') {
      let j = i + 1
      while (j < text.length && text[j] !== '"') j += text[j] === '\\' ? 2 : 1
      out += text.slice(i, j + 1)
      i = j
    } else if (c === '/' && text[i + 1] === '/') {
      while (i < text.length && text[i] !== '\n') i++
      out += '\n'
    } else if (c === '/' && text[i + 1] === '*') {
      const e = text.indexOf('*/', i + 2)
      out += text.slice(i, e === -1 ? text.length : e + 2).replace(/[^\n]/g, ' ')
      i = e === -1 ? text.length : e + 1
    } else out += c
  }
  try {
    return JSON.parse(out.replace(/,(\s*[}\]])/g, '$1'))
  } catch {
    return null
  }
}

function tsconfigs(ctx) {
  const seen = new Map()
  const add = (p) => {
    if (seen.has(p)) return
    const text = ctx.read(p)
    seen.set(p, text ? { path: p, text, data: parseJsonc(text) } : null)
    const cfg = seen.get(p)
    for (const ref of cfg?.data?.references || []) {
      if (typeof ref?.path !== 'string') continue
      const target = join(dirOf(p), ref.path)
      add(/\.json$/i.test(target) ? target : join(target, 'tsconfig.json'))
    }
  }
  const typed = ctx.files.filter((f) => /\.(?:tsx|ts|mts|cts)$/i.test(f.path) || ['vue', 'svelte', 'astro'].includes(f.kind))
  const dirs = new Set(typed.map((f) => dirOf(f.path)))
  for (let dir of dirs) {
    for (;;) {
      const p = join(dir, 'tsconfig.json')
      if (ctx.read(p)) {
        add(p)
        break
      }
      if (!dir) break
      dir = dirOf(dir)
    }
  }
  return [...seen.values()].filter((c) => c && c.data)
}

function typescriptMajor(ctx, configPath) {
  let dir = dirOf(configPath)
  for (;;) {
    const text = ctx.read(join(dir, 'package.json'))
    if (text) {
      const pkg = parseJsonc(text) || {}
      const range = pkg.devDependencies?.typescript || pkg.dependencies?.typescript
      if (range) {
        const m = /(\d+)/.exec(range.replace(/^npm:@typescript\/typescript\d*@/, ''))
        return m ? Number(m[1]) : null
      }
    }
    if (!dir) return null
    dir = dirOf(dir)
  }
}

function packageOf(ctx, configPath) {
  let dir = dirOf(configPath)
  for (;;) {
    const text = ctx.read(join(dir, 'package.json'))
    if (text) return parseJsonc(text)
    if (!dir) return null
    dir = dirOf(dir)
  }
}

function lineOfKey(text, key) {
  const i = text.search(new RegExp(`"${key}"\\s*:`))
  return i < 0 ? 1 : text.slice(0, i).split('\n').length
}

const isSolution = (data) => Array.isArray(data.files) && data.files.length === 0 && Array.isArray(data.references)

return Object.assign(e, { parseJsonc, tsconfigs, typescriptMajor, packageOf, lineOfKey, isSolution }) })();
m[252] = (() => { const e = {};
const { isSolution, lineOfKey, packageOf, tsconfigs } = m[251];
e.default = {
  check(ctx) {
    for (const cfg of tsconfigs(ctx)) {
      if (cfg.data.extends || isSolution(cfg.data)) continue
      const options = cfg.data.compilerOptions || {}
      if (options.isolatedModules === true || options.verbatimModuleSyntax === true) continue
      const pkg = packageOf(ctx, cfg.path)
      if (!pkg?.devDependencies?.vite && !pkg?.dependencies?.vite) continue
      ctx.report(
        { file: cfg.path, line: lineOfKey(cfg.text, 'compilerOptions') },
        'Vite compiles each file alone; add "verbatimModuleSyntax": true (or "isolatedModules": true).'
      )
    }
  }
}

return Object.assign(e, {  }) })();
m[253] = (() => { const e = {};
const { lineOfKey, tsconfigs, typescriptMajor } = m[251];
const lower = (v) => (typeof v === 'string' ? v.toLowerCase() : v)
const CHECKS = [
  ['target', (v) => ['es3', 'es5'].includes(lower(v)), 'use es2022 or later'],
  ['moduleResolution', (v) => ['node', 'node10', 'classic'].includes(lower(v)), 'use "bundler" (or "nodenext" for Node code)'],
  ['module', (v) => ['amd', 'umd', 'system', 'systemjs', 'none'].includes(lower(v)), 'use "esnext" (or "preserve")'],
  ['baseUrl', (v) => v !== undefined, 'write paths relative to the config instead'],
  ['downlevelIteration', (v) => v !== undefined, 'remove it'],
  ['outFile', (v) => v !== undefined, 'let the bundler produce one file'],
  ['esModuleInterop', (v) => v === false, 'remove it'],
  ['allowSyntheticDefaultImports', (v) => v === false, 'remove it']
]

e.default = {
  check(ctx) {
    for (const cfg of tsconfigs(ctx)) {
      const major = typescriptMajor(ctx, cfg.path)
      if (major === null || major < 6) continue
      const options = cfg.data.compilerOptions || {}
      for (const [key, bad, fix] of CHECKS)
        if (bad(options[key]))
          ctx.report(
            { file: cfg.path, line: lineOfKey(cfg.text, key) },
            `"${key}"${typeof options[key] === 'string' ? `: "${options[key]}"` : ''} is removed in TypeScript 7; ${fix}.`
          )
    }
  }
}

return Object.assign(e, {  }) })();
m[254] = (() => { const e = {};
const { findInCode } = m[58];
e.default = {
  check(ctx) {
    for (const f of findInCode(ctx, /(?:[:<,|&]|\bas|=>)\s*any(?![\w$])(?=\s*(?:[;,)=\]|&>{}?]|\[\]|$))/gm)) {
      if (!f.ts) continue
      const at = f.index + f.match[0].lastIndexOf('any')
      ctx.report(ctx.lineOf(at), 'Replace any with a real type, or unknown and a check before use.')
    }
  }
}

return Object.assign(e, {  }) })();
m[255] = (() => { const e = {};
const { blank, scriptBlocks } = m[58];
e.default = {
  check(ctx) {
    for (const block of scriptBlocks(ctx)) {
      const code = blank(block.text)
      const re = /@ts-(ignore|nocheck)\b/g
      for (const m of block.text.matchAll(re)) {
        const lineStart = block.text.lastIndexOf('\n', m.index) + 1
        const prefix = block.text.slice(lineStart, m.index)
        if (code[m.index] !== ' ' || !/(?:\/\/|\/\*|^\s*\*)\s*$/.test(prefix)) continue
        ctx.report(ctx.lineOf(block.offset + m.index), `Replace @ts-${m[1]} with @ts-expect-error and the reason.`)
      }
    }
  }
}

return Object.assign(e, {  }) })();
m[256] = (() => { const e = {};
const { isSolution, lineOfKey, tsconfigs, typescriptMajor } = m[251];
const FLAGS = [
  'strict',
  'noImplicitAny',
  'strictNullChecks',
  'strictFunctionTypes',
  'strictBindCallApply',
  'strictPropertyInitialization',
  'strictBuiltinIteratorReturn',
  'noImplicitThis',
  'useUnknownInCatchVariables',
  'alwaysStrict'
]

e.default = {
  check(ctx) {
    for (const cfg of tsconfigs(ctx)) {
      const options = cfg.data.compilerOptions || {}
      for (const flag of FLAGS)
        if (options[flag] === false)
          ctx.report({ file: cfg.path, line: lineOfKey(cfg.text, flag) }, `"${flag}": false turns off strict type checking; remove it.`)
      if (options.strict !== undefined || cfg.data.extends || isSolution(cfg.data)) continue
      const major = typescriptMajor(ctx, cfg.path)
      if (major !== null && major < 6)
        ctx.report({ file: cfg.path, line: lineOfKey(cfg.text, 'compilerOptions') }, `TypeScript ${major} is not strict by default; add "strict": true.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[257] = (() => { const e = {};
const { closing, findInCode } = m[58];
const UNTYPED = /^(?:unknown|any)\b/

function sourceEnd(code, start) {
  const json = /^(?:await\s+)?[\w$.]+\s*\.\s*json\s*\(\s*\)/.exec(code.slice(start))
  if (json) return start + json[0].length
  const parse = /^JSON\s*\.\s*parse\s*\(/.exec(code.slice(start))
  if (parse) return closing(code, start + parse[0].length - 1)
  return -1
}

e.default = {
  check(ctx) {
    for (const f of findInCode(ctx, /(?<![\w$.])(?:JSON\s*\.\s*parse\s*\(|(?:await\s+)?[\w$.]+\s*\.\s*json\s*\(\s*\))/g)) {
      if (!f.ts) continue
      const start = f.match.index
      const end = sourceEnd(f.code, start)
      if (end < 0) continue
      const after = /^\s*\)?\s*as\s+([\w$]+)/.exec(f.code.slice(end, end + 80))
      const before = /(?:const|let|var)\s+[\w$]+\s*:\s*([^=;]+?)\s*=\s*(?:\(\s*)?$/.exec(f.code.slice(Math.max(0, start - 120), start))
      const type = after?.[1] || before?.[1]
      if (!type || UNTYPED.test(type) || type === 'const') continue
      ctx.report(ctx.lineOf(f.index), `This data is typed as ${type.trim()} without a check; validate it with a schema or a type guard.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[258] = (() => { const e = {};
const { mayHave } = m[5];
const CONTAINERS = { nglistbox: 'listbox', ngtoolbar: 'toolbar', ngtree: 'tree', nggrid: 'grid', ngtablist: 'tab list', ngmenubar: 'menu bar' }

e.default = {
  check(ctx) {
    for (const el of ctx.elements()) {
      const found = Object.keys(CONTAINERS).find((n) => el.attrs.has(n))
      if (!found || el.attrs.has('ngcomboboxwidget') || ['aria-label', 'aria-labelledby'].some((n) => mayHave(el, n))) continue
      ctx.report(el, `This ${CONTAINERS[found]} has no name; add aria-label or aria-labelledby.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[259] = (() => { const e = {};
const { childrenOf, inner } = m[5];
e.default = {
  check(ctx) {
    for (const el of ctx.elements()) {
      const as = el.attrs.get('aschild')
      if (!el.component || !as || (as.dynamic && as.value !== 'true')) continue
      const source = inner(ctx, el)
      if (source === null) continue
      const children = childrenOf(ctx, el).filter((c) => c.index >= el.contentStart)
      let rest = source
      for (const c of [...children].reverse()) {
        const end = (c.end ?? ctx.text.indexOf('/>', c.index) + 2) - el.contentStart
        rest = rest.slice(0, c.index - el.contentStart) + rest.slice(end)
      }
      if (/[{}]/.test(rest)) continue
      if (children.length > 1) ctx.report(el, `<${el.rawName} asChild> has ${children.length} children and accepts one; wrap them in a single element.`)
      else if (rest.trim()) ctx.report(el, `<${el.rawName} asChild> has text beside its child; put the text inside one element.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[260] = (() => { const e = {};
const { scriptBlocks } = m[58];
const IMPORT = /import\s*(?:type\s*)?\{([^}]*)\}\s*from\s*["']@base-ui(?:-components)?\/react(?:\/[\w-]+)?["']/g

e.default = {
  check(ctx) {
    const parts = new Set()
    for (const { text } of scriptBlocks(ctx))
      for (const m of text.matchAll(IMPORT))
        for (const part of m[1].split(',')) {
          const name = part
            .trim()
            .split(/\s+as\s+/)
            .pop()
          if (name) parts.add(name)
        }
    if (!parts.size) return
    for (const el of ctx.elements())
      if (el.component && el.attrs.has('aschild') && parts.has(el.rawName.split('.')[0]))
        ctx.report(el.attrs.get('aschild'), `Base UI ignores asChild; write <${el.rawName} render={<YourElement />}> and keep the text as its children.`)
  }
}

return Object.assign(e, {  }) })();
m[261] = (() => { const e = {};
e.default = {
  check(ctx) {
    if (!/from\s+["']bits-ui["']/.test(ctx.text)) return
    for (const m of ctx.text.matchAll(/\{#snippet\s+child\s*\(([^)]*)\)\s*\}/g)) {
      const start = m.index + m[0].length
      const end = ctx.text.indexOf('{/snippet}', start)
      if (end === -1) continue
      const param = m[1].trim()
      const named = /\bprops\s*:\s*(\w+)/.exec(param)?.[1] || (/\bprops\b/.test(param) ? 'props' : /^\w+$/.test(param) ? param : null)
      if (named && new RegExp(`\\b${named}\\b`).test(ctx.text.slice(start, end))) continue
      ctx.report(ctx.lineOf(m.index), 'This child snippet does not use its props, so the part has no handlers and no ARIA; spread {...props} on its element.')
    }
  }
}

return Object.assign(e, {  }) })();
m[262] = (() => { const e = {};
const { inner, insideOf, mayHave } = m[5];
const CONTENT = /^(?:(?:Alert)?Dialog|Sheet|Drawer)(?:\.)?(?:Content|Popup)$|^DialogPanel$/
const NO_TITLE_INSIDE =
  /^(?:Alert)?Dialog|^(?:Sheet|Drawer|Field|Fieldset)|(?:Icon|Button|Input|Label|Image|Link|Form|Separator|Spinner|Textarea|Checkbox|Close)$/

e.default = {
  check(ctx) {
    const all = ctx.elements()
    for (const el of all) {
      if (!el.component || !CONTENT.test(el.rawName) || ['aria-label', 'aria-labelledby', 'aschild', 'render'].some((a) => mayHave(el, a))) continue
      const source = inner(ctx, el)
      if (!source || /\{\s*(?:props\.)?children\s*\}|\{@render|<slot\b/.test(source)) continue
      const parts = all.filter((e) => e.component && insideOf(e, el))
      if (parts.some((e) => /Title$/.test(e.rawName) || !NO_TITLE_INSIDE.test(e.rawName))) continue
      ctx.report(el, `This <${el.rawName}> has no title part, so a screen reader announces a dialog without a name.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[263] = (() => { const e = {};
const { inner, insideOf, mayHave } = m[5];
const ARIA = new Set([
  'TextField',
  'NumberField',
  'SearchField',
  'Select',
  'ComboBox',
  'DateField',
  'TimeField',
  'DatePicker',
  'DateRangePicker',
  'RadioGroup',
  'CheckboxGroup',
  'Slider',
  'TagGroup',
  'ColorField'
])
const ARK = new Set(['Field', 'Select', 'Combobox', 'NumberInput', 'DatePicker', 'RadioGroup', 'Slider', 'TagsInput', 'PinInput', 'FileUpload', 'Listbox'])
const PARTS =
  /^(?:Input|TextArea|Button|Group|Popover|ListBox|ListBoxItem|ListBoxSection|SelectValue|FieldError|Text|DateInput|DateSegment|Dialog|Calendar\w*|RangeCalendar|Heading|Radio|Checkbox|Slider(?:Track|Thumb|Output)|TagList|Tag|Portal|[A-Z]\w*Icon|Icon)$/
const FROM = /\bimport\s*(?:type\s*)?\{([^{}]*)\}\s*from\s*['"](react-aria-components(?:\/[\w-]+)?|@ark-ui\/[\w-]+(?:\/[\w-]+)?)['"]/g

e.default = {
  check(ctx) {
    const aria = new Set()
    const ark = new Set()
    for (const m of ctx.text.matchAll(FROM))
      for (const part of m[1].split(',')) {
        const name = part.trim()
        if (m[2].startsWith('@ark-ui') ? ARK.has(name) : ARIA.has(name)) (m[2].startsWith('@ark-ui') ? ark : aria).add(name)
      }
    if (!aria.size && !ark.size) return
    const all = ctx.elements()
    for (const el of all) {
      if (!el.component) continue
      const family = /^(\w+)\.Root$/.exec(el.rawName)?.[1]
      if (!(aria.has(el.rawName) || ark.has(family)) || ['aria-label', 'aria-labelledby'].some((n) => mayHave(el, n))) continue
      const source = inner(ctx, el)
      if (!source || /\{\s*(?:props\.)?children\s*\}/.test(source)) continue
      const parts = all.filter((e) => insideOf(e, el))
      if (parts.some((e) => /label$/i.test(e.rawName) || (e.component && !PARTS.test(e.rawName) && !(family && e.rawName.startsWith(`${family}.`))))) continue
      ctx.report(el, `<${el.rawName}> has no label part, so a screen reader announces a field without a name.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[264] = (() => { const e = {};
const { inner, insideOf, literal, mayHave } = m[5];
const NAMES = ['aria-label', 'aria-labelledby', 'title']

e.default = {
  check(ctx) {
    const all = ctx.elements()
    for (const el of all) {
      if (!el.component || el.rawName !== 'Button' || !/^icon/.test(literal(el.attrs.get('size')) || '') || NAMES.some((a) => mayHave(el, a))) continue
      const source = inner(ctx, el)
      if (source === null || /\{/.test(source.replace(/=\{[^{}]*\}/g, ''))) continue
      if (source.replace(/<[^>]*>/g, '').trim()) continue
      const parts = all.filter((e) => insideOf(e, el) && e.index >= el.contentStart)
      if (
        parts.some(
          (e) => e.spread || NAMES.some((a) => e.attrs.has(a)) || e.attrs.has('render') || (!e.selfClosing && e.name !== 'svg' && !e.ancestors.includes('svg'))
        )
      )
        continue
      ctx.report(el, 'This icon button has no name; add aria-label with the action.')
    }
  }
}

return Object.assign(e, {  }) })();
m[265] = (() => { const e = {};
const { inner, mayHave } = m[5];
const NAMES = ['aria-label', 'aria-labelledby', 'title', 'text', 'label']

e.default = {
  check(ctx) {
    for (const el of ctx.elements()) {
      if (!/^(?:v-btn|VBtn|Button)$/.test(el.rawName) || !el.attrs.has('icon') || NAMES.some((n) => mayHave(el, n))) continue
      const text = (inner(ctx, el) || '').replace(/<(?:v-icon|VIcon)[^>]*>[^<]*<\/(?:v-icon|VIcon)>/g, '').trim()
      if (!text) ctx.report(el, 'This button shows only an icon; add aria-label with the action.')
    }
  }
}

return Object.assign(e, {  }) })();
m[266] = (() => { const e = {};
const NAMES = {
  calendar: 'primevue/datepicker',
  dropdown: 'primevue/select',
  chips: 'primevue/inputtags',
  inputswitch: 'primevue/toggleswitch',
  overlaypanel: 'primevue/popover',
  tabview: 'primevue/tabs',
  tabmenu: 'primevue/tabs',
  inlinemessage: 'primevue/message',
  badgedirective: 'primevue/overlaybadge'
}
const IMPORT = /\bfrom\s*['"](?:primevue\/([a-z]+)|(@primevue\/themes|primevue\/themes|primevue\/resources)(?:\/[^'"]*)?)['"]/g

e.default = {
  check(ctx) {
    for (const m of ctx.text.matchAll(IMPORT)) {
      const old = m[2] || (Object.hasOwn(NAMES, m[1]) ? `primevue/${m[1]}` : null)
      if (old) ctx.report(ctx.lineOf(m.index), `${old} is an old name; import ${m[2] ? '@primeuix/themes' : NAMES[m[1]]}.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[267] = (() => { const e = {};
const { literal } = m[5];
const INVALID = /!\s*\(?\s*[\w.$?]*\b(?:is_?)?(?:form_?)?valid\b|(?:\.|\b)\$?(?:is|form)?invalid\b/i

e.default = {
  check(ctx) {
    for (const el of ctx.elements()) {
      if (!(el.name === 'button' || el.name === 'input' || (el.component && /button$/i.test(el.rawName)))) continue
      const type = literal(el.attrs.get('type'))
      const submits = type === 'submit' || (el.name === 'button' && !el.attrs.has('type') && el.ancestors.includes('form'))
      const disabled = el.attrs.get('disabled')
      if (submits && disabled?.dynamic && INVALID.test(disabled.value))
        ctx.report(disabled, 'A submit button that is disabled until the form is valid never says what is missing; keep it enabled and show the errors.')
    }
  }
}

return Object.assign(e, {  }) })();
m[268] = (() => { const e = {};
const { literal, staticText } = m[5];
const NARROW = /filter|search|selection|filtr|szukan|wyszukiw/i

e.default = {
  check(ctx) {
    for (const el of ctx.elements(['button', 'input'])) {
      if ((literal(el.attrs.get('type')) || '').toLowerCase() !== 'reset') continue
      const label = [literal(el.attrs.get('value')), literal(el.attrs.get('aria-label')), el.name === 'button' ? (staticText(ctx, el) ?? 'filters?') : ''].join(
        ' '
      )
      if (!NARROW.test(label)) ctx.report(el, 'A reset button throws away everything the person typed; remove it.')
    }
  }
}

return Object.assign(e, {  }) })();
m[269] = (() => { const e = {};
const { closing, findInCode } = m[58];
const REQUEST = /(?<![\w$.])(?:\$?fetch|axios(?:\s*\.\s*\w+)?)\s*\(/
const WRITE = /(?<![\w$.])[\w$]+\s*\.\s*value\s*(?:[-+*/%]?=(?![=>])|\+\+|--)/

e.default = {
  check(ctx) {
    for (const f of findInCode(ctx, /(?<![\w$.])computed\s*(?:<[^>\n]*>)?\s*\(/g)) {
      const open = f.match.index + f.match[0].length - 1
      const end = closing(f.code, open)
      if (end < 0) continue
      const body = f.code.slice(open + 1, end - 1)
      const line = ctx.lineOf(f.index)
      if (/^\s*async\b/.test(body)) ctx.report(line, 'computed() with an async getter returns a promise; load in a watcher and derive from a ref.')
      else if (REQUEST.test(body)) ctx.report(line, 'This computed starts a request; load data in a watcher or loader, not in a computed.')
      else if (!/^\s*\{/.test(body) && WRITE.test(body)) ctx.report(line, 'This computed changes other state; keep the getter pure.')
    }
  }
}

return Object.assign(e, {  }) })();
m[270] = (() => { const e = {};
const { closing, findInCode } = m[58];
function depthIn(code, from, to) {
  let depth = 0
  for (let i = from; i < to; i++) {
    if ('{[('.includes(code[i])) depth++
    else if ('}])'.includes(code[i])) depth--
  }
  return depth
}

e.default = {
  check(ctx) {
    for (const f of findInCode(ctx, /(?<![\w$.])defineProps\s*\(\s*\[/g))
      ctx.report(ctx.lineOf(f.index), 'Props declared as an array of names have no types; use a type or an object with type and required.')
    for (const f of findInCode(ctx, /(?:export\s+default|defineComponent\s*\()\s*\{/g)) {
      const open = f.match.index + f.match[0].length - 1
      const end = closing(f.code, open)
      if (end < 0) continue
      const re = /(?<![\w$.])props\s*:\s*\[/g
      re.lastIndex = open
      for (const m of f.code.matchAll(re)) {
        if (m.index >= end) break
        if (depthIn(f.code, open, m.index) === 1)
          ctx.report(ctx.lineOf(f.offset + m.index), 'Props declared as an array of names have no types; use an object with type and required.')
      }
    }
  }
}

return Object.assign(e, {  }) })();
m[271] = (() => { const e = {};
const NAV = /^\s*(?:\$?router\s*\.\s*(?:push|replace)|navigateTo)\s*\(\s*(?:["'`][^"'`]*["'`]|\{[^}]*\})\s*\)\s*;?\s*$/

e.default = {
  check(ctx) {
    for (const el of ctx.elements(['button', 'input'])) {
      if (el.name === 'input' && el.attrs.get('type')?.value !== 'button') continue
      const click = el.attrs.get('onclick')
      if (!click?.event || !NAV.test(click.value)) continue
      ctx.report(click.line, `This button only navigates (${click.value.trim()}); use RouterLink or NuxtLink with to.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[272] = (() => { const e = {};
const EXEMPT = /^(?:app|index|error|default|layout)$/i
const ROUTE_DIRS = /(?:^|\/)(?:pages|views|layouts|routes|screens)\//i

e.default = {
  check(ctx) {
    for (const f of ctx.files) {
      if (f.kind !== 'vue') continue
      const base = f.path
        .split('/')
        .pop()
        .replace(/\.vue$/i, '')
      if (EXEMPT.test(base) || ROUTE_DIRS.test(f.path) || /[[\]._-]/.test(base)) continue
      if (/(?:^|\/)components\/[^/]+\/[^/]+$/i.test(f.path)) continue
      if (/^[A-Z]?[a-z0-9]+$/.test(base))
        ctx.report(
          { file: f.path, line: 1 },
          `${base}.vue is a single-word component name; rename it to two or more words (for example App${base[0].toUpperCase()}${base.slice(1)}.vue).`
        )
    }
  }
}

return Object.assign(e, {  }) })();
m[273] = (() => { const e = {};
const INDEX = /^(?:i|j|idx|ix|ind|index|[a-z]+Index|pos|position)$/

function aliases(expr) {
  const m = /^\s*\(([^)]*)\)\s+(?:in|of)\s/.exec(expr)
  if (!m) return null
  return m[1].split(',').map((s) => s.trim())
}

e.default = {
  check(ctx) {
    for (const el of ctx.elements()) {
      const vfor = el.attrs.get('v-for')
      const key = el.attrs.get('key')
      if (!vfor || !key?.dynamic) continue
      const names = aliases(vfor.value)
      if (!names || names.length < 2) continue
      const index = names.length === 3 ? names[2] : names[1]
      if (!/^[\w$]+$/.test(index) || (names.length === 2 && !INDEX.test(index))) continue
      const ids = (
        key.value
          .replace(/(["'])(?:(?!\1).)*\1/g, '')
          .replace(/`[^`$]*/g, '')
          .replace(/\$\{|\}/g, ' ')
          .match(/[A-Za-z_$][\w$]*/g) || []
      ).filter((w) => w !== 'String' && w !== 'toString')
      if (ids.length === 1 && ids[0] === index) ctx.report(key.line, `:key="${key.value}" is the loop index; use a stable id from the item.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[274] = (() => { const e = {};
const { findInCode } = m[58];
const MUTATORS = 'push|pop|splice|shift|unshift|sort|reverse|fill|copyWithin'

e.default = {
  check(ctx) {
    for (const f of findInCode(ctx, /(?:const|let)\s+([\w$]+)\s*(?::[^=]+)?=\s*(?:withDefaults\s*\(\s*)?defineProps\b/g)) {
      const p = f.match[1]
      const code = f.code
      const path = `(?<![\\w$.])${p}\\s*\\.\\s*[\\w$]+(?:\\s*\\.\\s*[\\w$]+|\\s*\\[[^\\]\\n]*\\])*`
      const res = [
        new RegExp(`${path}\\s*(?:[-+*/%]?=(?!=)|\\+\\+|--)`, 'g'),
        new RegExp(`(?:\\+\\+|--)\\s*${path}`, 'g'),
        new RegExp(`${path}\\s*\\.\\s*(?:${MUTATORS})\\s*\\(`, 'g')
      ]
      const seen = new Set()
      for (const re of res) {
        for (const m of code.matchAll(re)) {
          const line = ctx.lineOf(f.offset + m.index)
          if (seen.has(line)) continue
          seen.add(line)
          ctx.report(line, `${m[0].trim()} changes a prop; emit an event (or defineModel) or work on a local copy.`)
        }
      }
    }
  }
}

return Object.assign(e, {  }) })();
m[275] = (() => { const e = {};
const { findInCode } = m[58];
e.default = {
  check(ctx) {
    for (const f of findInCode(ctx, /(?:const|let|var)\s*\{[^}]*\}\s*=\s*(?:shallowReactive|reactive)\s*\(/g))
      ctx.report(ctx.lineOf(f.index), 'Destructuring reactive() loses reactivity; use toRefs() or keep the object.')
    for (const f of findInCode(ctx, /(const|let)\s+([\w$]+)\s*(?::[^=\n]+)?=\s*(?:shallowReactive|reactive)\s*(?:<[^>\n]*>)?\s*\(/g)) {
      const [, kind, n] = f.match
      const after = f.match.index + f.match[0].length
      const rest = f.code.slice(after)
      const destructure = new RegExp(`(?:const|let|var)\\s*\\{[^}]*\\}\\s*=\\s*${n}\\s*(?:$|[;\\n)])`, 'gm')
      for (const m of rest.matchAll(destructure))
        ctx.report(ctx.lineOf(f.offset + after + m.index), `Destructuring ${n} (reactive) gives plain copies; use toRefs(${n}).`)
      if (kind !== 'let') continue
      const assign = new RegExp(`(?<![\\w$.])${n}\\s*=(?![=>])`, 'g')
      for (const m of rest.matchAll(assign))
        ctx.report(ctx.lineOf(f.offset + after + m.index), `Reassigning ${n} replaces the reactive proxy; use Object.assign(${n}, ...) or a ref.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[276] = (() => { const e = {};
e.default = {
  check(ctx) {
    for (const el of ctx.elements())
      if (el.attrs.has('v-for') && el.attrs.has('v-if'))
        ctx.report(el.attrs.get('v-if').line, `v-if and v-for on one <${el.rawName}>; filter with a computed list or move v-if to a wrapper.`)
  }
}

return Object.assign(e, {  }) })();
m[277] = (() => { const e = {};
const { findInCode } = m[58];
const DECL = /(?:const|let)\s+([\w$]+)\s*(?::[^=\n]+)?=\s*(?:ref|shallowRef|computed|toRef|useTemplateRef|customRef)\s*(?:<[^>\n]*>)?\s*\(/g

e.default = {
  check(ctx) {
    const seen = new Set()
    for (const f of findInCode(ctx, DECL)) {
      const n = f.match[1]
      const code = f.code
      const name = `(?<![\\w$.])${n}(?![\\w$])(?!\\s*(?:\\.|\\(|\\?\\.|:|=(?!=)))`
      const res = [
        new RegExp(`\\b(?:if|while)\\s*\\(\\s*!*\\s*${name}\\s*\\)`, 'g'),
        new RegExp(`(?<![\\w$)\\]])!\\s*${name}`, 'g'),
        new RegExp(`${name}\\s*(?:===|!==|==|!=|<=|>=|<(?![\\w$])|>|\\+(?![+=])|-(?![-=>])|\\*|%|\\?(?![.?:])|&&|\\|\\||\\?\\?)`, 'g'),
        new RegExp(`(?:===|!==|==|!=|<=|>=|\\+|-|\\*|%)\\s*${name}`, 'g'),
        new RegExp(`${name}\\s*(?:\\+\\+|--)`, 'g')
      ]
      for (const re of res) {
        for (const m of code.matchAll(re)) {
          if (m.index < f.match.index + f.match[0].length) continue
          const line = ctx.lineOf(f.offset + m.index)
          if (seen.has(`${n}:${line}`)) continue
          seen.add(`${n}:${line}`)
          ctx.report(line, `${n} is a ref here; use ${n}.value in script code.`)
        }
      }
    }
  }
}

return Object.assign(e, {  }) })();
m[278] = (() => { const e = {};
e.default = {
  check(ctx) {
    const all = ctx.elements()
    for (const el of all) {
      if (!el.attrs.has('v-for') || el.attrs.has('key') || el.spread) continue
      if (el.name === 'template' && all.some((c) => c.parent === el && (c.attrs.has('key') || c.spread))) continue
      ctx.report(el, `<${el.rawName} v-for="${el.attrs.get('v-for').value}"> has no :key; bind a stable id from the item.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[279] = (() => { const e = {};
const { closing } = m[58];
function classes(code, base = /LitElement|HTMLElement|HTML\w*Element/) {
  const out = []
  const re = /class\s+([\w$]+)?\s*extends\s+([\w$.]+(?:\([^)]*\))?)\s*\{/g
  let m
  while ((m = re.exec(code))) {
    if (!base.test(m[2])) continue
    const open = m.index + m[0].length - 1
    const end = closing(code, open)
    if (end > 0) out.push({ name: m[1] || '', base: m[2], start: m.index, open, end })
  }
  return out
}

function objectKeys(code, open) {
  const end = closing(code, open)
  const keys = []
  let depth = 0
  for (let i = open; i < end; i++) {
    const c = code[i]
    if ('{[('.includes(c)) depth++
    else if ('}])'.includes(c)) depth--
    else if (depth === 1 && /[\w$]/.test(c) && !/[\w$]/.test(code[i - 1])) {
      const m = /^([\w$]+)\s*:/.exec(code.slice(i, i + 80))
      if (m) keys.push(m[1])
      i += (m ? m[1].length : 1) - 1
    }
  }
  return keys
}

function reactiveNames(code, cls) {
  const body = code.slice(cls.open, cls.end)
  const names = new Set()
  const stat = /static\s+(?:get\s+)?properties\s*(=\s*\{|\(\s*\)\s*\{)/.exec(body)
  if (stat) {
    let open = cls.open + stat.index + stat[0].length - 1
    if (stat[1].startsWith('(')) {
      const ret = /return\s*\{/.exec(code.slice(open, closing(code, open)))
      open = ret ? open + ret.index + ret[0].length - 1 : -1
    }
    if (open > 0) for (const k of objectKeys(code, open)) names.add(k)
  }
  const deco = /@(?:property|state)\s*\([^)]*\)\s*(?:(?:public|private|protected|readonly|declare|accessor)\s+)*([\w$]+)/g
  let m
  while ((m = deco.exec(body))) names.add(m[1])
  return names
}

function fields(code, cls) {
  const out = []
  let depth = 0
  let lineStart = true
  for (let i = cls.open + 1; i < cls.end - 1; i++) {
    const c = code[i]
    if (c === '\n') {
      lineStart = true
      continue
    }
    if (depth === 0 && lineStart && !/\s/.test(c)) {
      const m = /^((?:(?:static|declare|accessor|readonly|public|private|protected)\s+)*)(#?[\w$]+)\s*[?!]?\s*(?::[^=;\n]+)?(=|;|\n|$)/.exec(code.slice(i, code.indexOf('\n', i) + 1 || cls.end))
      if (m && !/^(?:get|set|async|constructor)$/.test(m[2]) && !/\(/.test(code.slice(i, i + m[0].length)))
        out.push({ name: m[2], index: i, isStatic: /\bstatic\b/.test(m[1]), modifiers: m[1] })
    }
    if (!/\s/.test(c)) lineStart = false
    if ('{[('.includes(c)) depth++
    else if ('}])'.includes(c)) depth--
  }
  return out
}

return Object.assign(e, { classes, reactiveNames, fields }) })();
m[280] = (() => { const e = {};
const { closing, findInCode } = m[58];
const { classes } = m[279];
const HOST =
  /this\s*\.\s*(?:(getAttribute|setAttribute|hasAttribute|removeAttribute|toggleAttribute|getAttributeNames|attributes|classList|className|dataset|appendChild|append|prepend|replaceChildren|insertAdjacentHTML|insertAdjacentElement|innerHTML|outerHTML|textContent|innerText|children|childNodes|firstChild|firstElementChild|querySelector|querySelectorAll)\b|(id)(?=\s*=[^=]))/g

e.default = {
  check(ctx) {
    const done = new Set()
    for (const f of findInCode(ctx, /constructor\s*\([^)]*\)\s*\{/g)) {
      const cls = classes(f.code, /^HTML\w*Element$/).find((c) => c.open < f.match.index && f.match.index < c.end)
      if (!cls || done.has(f.offset + cls.open)) continue
      done.add(f.offset + cls.open)
      const open = f.match.index + f.match[0].length - 1
      const body = f.code.slice(open, closing(f.code, open))
      HOST.lastIndex = 0
      const m = HOST.exec(body)
      if (m)
        ctx.report(
          ctx.lineOf(f.offset + open + m.index),
          `this.${m[1] || m[2]} in the constructor touches the host's attributes or children; move it to connectedCallback.`
        )
    }
  }
}

return Object.assign(e, {  }) })();
m[281] = (() => { const e = {};
const HOST_DISPLAY = /:host\s*\{[^}]*?\bdisplay\s*:\s*(?!none\b)[a-z-]+/g
const HIDDEN = /:host\s*\(\s*\[\s*hidden\s*\]\s*\)/

e.default = {
  check(ctx) {
    if (!ctx.text.includes(':host') || HIDDEN.test(ctx.text)) return
    if (ctx.kind === 'jsx') {
      HOST_DISPLAY.lastIndex = 0
      const m = HOST_DISPLAY.exec(ctx.text)
      if (m) ctx.report(ctx.lineOf(m.index), 'Add :host([hidden]) { display: none; } next to the :host display rule.')
      return
    }
    for (const block of ctx.css()) {
      if (!/(^|[\s,]):host(?![\w(-])/.test(block.prelude)) continue
      const d = block.decls.find((x) => x.prop === 'display' && !/^none\b/.test(x.value.trim()))
      if (d) return ctx.report(d.line, 'Add :host([hidden]) { display: none; } next to the :host display rule.')
    }
  }
}

return Object.assign(e, {  }) })();
m[282] = (() => { const e = {};
const { findInCode } = m[58];
const { classes, fields, reactiveNames } = m[279];
e.default = {
  check(ctx) {
    const seen = new Set()
    for (const f of findInCode(ctx, /extends\s+[\w$.]*LitElement\b/g)) {
      if (f.ts || seen.has(f.offset)) continue
      seen.add(f.offset)
      for (const cls of classes(f.code, /LitElement/)) {
        const names = reactiveNames(f.code, cls)
        for (const field of fields(f.code, cls))
          if (names.has(field.name) && !field.isStatic && !/\b(?:accessor|declare)\b/.test(field.modifiers))
            ctx.report(
              ctx.lineOf(f.offset + field.index),
              `The class field ${field.name} hides Lit's reactive property; set it in the constructor (or use accessor).`
            )
      }
    }
  }
}

return Object.assign(e, {  }) })();
m[283] = (() => { const e = {};
const { findInCode } = m[58];
const { classes, reactiveNames } = m[279];
const MUTATE = /this\s*\.\s*([\w$]+)\s*\.\s*(push|pop|shift|unshift|splice|sort|reverse|fill|copyWithin)\s*\(/g

e.default = {
  check(ctx) {
    const seen = new Set()
    for (const f of findInCode(ctx, /extends\s+[\w$.]*LitElement\b/g)) {
      if (seen.has(f.offset)) continue
      seen.add(f.offset)
      for (const cls of classes(f.code, /LitElement/)) {
        const names = reactiveNames(f.code, cls)
        const body = f.code.slice(cls.open, cls.end)
        MUTATE.lastIndex = 0
        for (const m of body.matchAll(MUTATE)) {
          if (!names.has(m[1])) continue
          const after = body.slice(m.index, m.index + 400)
          const end = after.search(/\n\s{0,2}\}/)
          if (/requestUpdate\s*\(/.test(end > 0 ? after.slice(0, end) : after)) continue
          ctx.report(
            ctx.lineOf(f.offset + cls.open + m.index),
            `this.${m[1]}.${m[2]}() mutates a reactive array in place, so Lit does not render; assign a new array.`
          )
        }
      }
    }
  }
}

return Object.assign(e, {  }) })();
m[284] = (() => { const e = {};
const { closing, findInCode } = m[58];
const SAFE = /^\s*(?:(["'])[\s\S]*\1|`[^`$]*`|(?:[\w$]+\.)?sanitize(?:Html)?\s*\()/

e.default = {
  check(ctx) {
    for (const f of findInCode(ctx, /(?<![\w$.])(unsafeHTML|unsafeSVG|unsafeStatic)\s*\(/g)) {
      const open = f.match.index + f.match[0].length - 1
      const end = closing(f.code, open)
      if (end < 0) continue
      const arg = f.raw.slice(open + 1, end - 1).trim()
      if (!arg || (SAFE.test(arg) && !/^["'`].*["'`]\s*\+/.test(arg))) continue
      ctx.report(ctx.lineOf(f.index), `${f.match[1]}() renders its argument as markup; render data as \${text} or sanitize it first.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[285] = (() => { const e = {};
const { closing, findInCode, splitArgs } = m[58];
e.default = {
  check(ctx) {
    for (const f of findInCode(ctx, /customElements\s*\.\s*define\s*\(/g)) {
      const open = f.match.index + f.match[0].length - 1
      const end = closing(f.code, open)
      if (end < 0) continue
      const args = splitArgs(f.code, open, end)
      if (args[2] && /\bextends\s*:/.test(f.code.slice(args[2].start, args[2].end)))
        ctx.report(ctx.lineOf(f.index), 'This defines a customized built-in (extends), which Safari does not support; define an autonomous element instead.')
    }
    for (const el of ctx.elements()) {
      const is = el.attrs.get('is')
      if (!is || is.dynamic || el.name === 'component' || /^vue:/.test(is.value) || !is.value.includes('-')) continue
      ctx.report(is.line, `<${el.name} is="${is.value}"> is a customized built-in, which Safari does not support; use <${is.value}> wrapping a native element.`)
    }
  }
}

return Object.assign(e, {  }) })();
m[286] = (() => { const e = {};
const { findInRaw } = m[58];
const RESERVED = new Set([
  'annotation-xml',
  'color-profile',
  'font-face',
  'font-face-src',
  'font-face-uri',
  'font-face-format',
  'font-face-name',
  'missing-glyph'
])

function problem(name) {
  if (RESERVED.has(name)) return 'is reserved'
  if (!/^[a-z]/.test(name)) return 'must start with a lowercase letter'
  if (/[A-Z]/.test(name)) return 'must not contain uppercase letters'
  if (!name.includes('-')) return 'must contain a hyphen'
  if (/[\s"'<>/=]/.test(name)) return 'contains characters a tag name cannot have'
  return null
}

e.default = {
  check(ctx) {
    for (const re of [/customElements\s*\.\s*define\s*\(\s*(["'`])([^"'`$]*)\1/g, /@customElement\s*\(\s*(["'`])([^"'`$]*)\1/g])
      for (const f of findInRaw(ctx, re)) {
        const why = problem(f.match[2])
        if (why)
          ctx.report(
            ctx.lineOf(f.index),
            `Custom element name "${f.match[2]}" ${why}; use a lowercase name with a hyphen, such as acme-${f.match[2].toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'element'}.`
          )
      }
  }
}

return Object.assign(e, {  }) })();
const checks = [
{ rule: {"id":"a11y/aria-hidden-focusable","title":"aria-hidden=\"true\" is never on a focusable element or on an element that contains one.","severity":"serious","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Hide content from everyone with `hidden` or `inert` (inert also removes it from focus and from pointer use), or take the controls out of the hidden part. Use `aria-hidden=\"true\"` only on decoration such as icons and duplicated visuals with nothing focusable inside.","source":{"title":"WCAG 2.2, Understanding SC 4.1.2 Name, Role, Value","url":"https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html"}}, impl: m[6].default, project: false },
{ rule: {"id":"a11y/aria-label-generic","title":"aria-label and aria-labelledby go on controls, landmarks and named roles, never on a plain div, span or p.","severity":"serious","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Move the label to the thing people interact with (the `\u003cbutton>` around the icon), use a landmark element (`\u003csection aria-label>`, `\u003cnav aria-label>`), or give the element a role that takes a name (`role=\"img\"` for a status dot, `role=\"region\"` for a named area).","source":{"title":"W3C, ARIA in HTML (allowed ARIA attributes per element)","url":"https://www.w3.org/TR/html-aria/"}}, impl: m[7].default, project: false },
{ rule: {"id":"a11y/aria-ref-exists","title":"Ids named in aria-labelledby, aria-describedby and aria-errormessage exist in the page and are unique.","severity":"serious","applies":["html"],"stack":[],"requires":[],"fix":"Correct the id or the reference, and make ids unique per page. In components, generate ids (`useId()` in React and Vue 3.5, `$props.id()` in Svelte 5) and pass them down instead of hard-coding them.","source":{"title":"WCAG 2.2, Understanding SC 1.3.1 Info and Relationships","url":"https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html"}}, impl: m[8].default, project: false },
{ rule: {"id":"a11y/aria-valid","title":"Every role value is a real WAI-ARIA role and every aria-* attribute name exists (aria-labelledby, not aria-labeledby).","severity":"serious","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Use the role names of WAI-ARIA 1.2 (`tablist`, not `tabs`) and the exact attribute names (`aria-labelledby`, `aria-describedby`). Better still, use the native element that carries the role. Lint JSX with `eslint-plugin-jsx-a11y` to catch these while typing.","source":{"title":"W3C, WAI-ARIA 1.2 (roles and states and properties)","url":"https://www.w3.org/TR/wai-aria-1.2/"}}, impl: m[9].default, project: false },
{ rule: {"id":"a11y/autocomplete-valid","title":"An autocomplete attribute holds only tokens the HTML standard defines (email, given-name, new-password…).","severity":"serious","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Use a field name from the standard (`name`, `given-name`, `family-name`, `email`, `tel`, `street-address`, `postal-code`, `country-name`, `bday`, `username`, `current-password`, `new-password`, `one-time-code`, `cc-number`…), optionally preceded by `section-*`, `shipping` or `billing`, and for contact fields `home`, `work` or `mobile`. Use `off` only where autofill would be wrong, never to stop password managers.","source":{"title":"WCAG 2.2, Understanding SC 1.3.5 Identify Input Purpose","url":"https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose.html"}}, impl: m[11].default, project: false },
{ rule: {"id":"a11y/combobox-on-input","title":"role=\"combobox\" sits on the input itself (ARIA 1.2), not on a wrapper element that contains the input.","severity":"serious","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Put `role=\"combobox\"`, `aria-expanded`, `aria-controls` (the listbox id) and `aria-autocomplete` on the `\u003cinput>`, keep its `\u003clabel>`, and drop the wrapper's role and `aria-owns`. A select-only combobox (no typing) puts the role on a focusable `div` or `button` and has no input.","source":{"title":"WAI-ARIA Authoring Practices, Combobox pattern","url":"https://www.w3.org/WAI/ARIA/apg/patterns/combobox/"}}, impl: m[12].default, project: false },
{ rule: {"id":"a11y/contrast-literal","title":"Text and background colours that one rule sets together reach 4.5:1, or 3:1 for large text.","severity":"serious","applies":["css","scss","less","html","vue","svelte","astro","angular"],"stack":[],"requires":[],"fix":"Change the lightness of one of the two colours until the pair passes; `frontend-skills contrast \u003ctext> \u003cbackground>` prints the ratio and the nearest colour of the same hue that does. Fix the token when the colour comes from one, so every use is fixed at once.","source":{"title":"WCAG 2.2, Understanding SC 1.4.3 Contrast (Minimum)","url":"https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html"}}, impl: m[14].default, project: false },
{ rule: {"id":"a11y/control-name","title":"Every button and link has an accessible name; icon-only controls get visually hidden text or aria-label.","severity":"critical","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Prefer visible text. For an icon-only control, add text that is hidden visually but read (`\u003cspan class=\"sr-only\">Close\u003c/span>`) or `aria-label=\"Close\"`, and mark the icon `aria-hidden=\"true\"`. A linked image names the link through its `alt`. Use the same word people see in tooltips and elsewhere on the site.","source":{"title":"WCAG 2.2, Understanding SC 4.1.2 Name, Role, Value","url":"https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html"}}, impl: m[15].default, project: false },
{ rule: {"id":"a11y/dialog-name","title":"Every dialog has an accessible name, usually aria-labelledby pointing at its visible heading.","severity":"serious","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Give the dialog a visible heading with an id and set `aria-labelledby` to it; use `aria-label` only when there is no visible title. For an alert dialog, also point `aria-describedby` at the message.","source":{"title":"WAI-ARIA Authoring Practices, Dialog (Modal) pattern","url":"https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/"}}, impl: m[16].default, project: false },
{ rule: {"id":"a11y/dialog-native","title":"Build dialogs on the native \u003cdialog> element opened with showModal() rather than a div with role=\"dialog\".","severity":"minor","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Render `\u003cdialog>`, open it with `dialog.showModal()` (modal) or `dialog.show()` (non-modal), close it with `dialog.close()` or a `\u003cform method=\"dialog\">`, and style the overlay with `::backdrop`. Keep a component library's dialog if the project uses one; check it renders `\u003cdialog>` or implements the APG pattern.","source":{"title":"MDN, the dialog element","url":"https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog"}}, impl: m[17].default, project: false },
{ rule: {"id":"a11y/focus-forced-colors","title":"A focus style made only of box-shadow keeps a transparent outline, so it survives forced colours.","severity":"moderate","applies":["css","scss","less","html","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Replace `outline: none` with `outline: 2px solid transparent`: it is invisible normally and the browser paints it in a system colour in forced-colours mode. Or draw the ring with `outline` and `outline-offset`, which follow the border radius in current browsers.","source":{"title":"MDN, forced-colors (properties affected)","url":"https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/forced-colors"}}, impl: m[18].default, project: false },
{ rule: {"id":"a11y/focus-visible","title":"Never remove the focus outline without drawing a visible replacement for keyboard focus.","severity":"serious","applies":["css","scss","less","html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Style `:focus-visible` instead of removing focus styles: `button:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }`. If the design needs no ring for mouse clicks, `:focus:not(:focus-visible) { outline: none; }` is acceptable. With Tailwind, pair `outline-none` with a `focus-visible:ring-*` or `focus-visible:outline-*` class.","source":{"title":"WCAG 2.2, Understanding SC 2.4.7 Focus Visible","url":"https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html"}}, impl: m[19].default, project: false },
{ rule: {"id":"a11y/font-size-relative","title":"The root font size is not set in pixels, so text follows the reader's default size; use rem for type.","severity":"minor","applies":["css","scss","less","html","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Leave the root size alone, or set it as a percentage (`100%`), and size type in `rem`. If the design system needs 10px maths, use `62.5%` on the root and keep every other size in rem.","source":{"title":"WCAG 2.2 Technique C28, specifying the size of text containers using em units","url":"https://www.w3.org/WAI/WCAG22/Techniques/css/C28"}}, impl: m[20].default, project: false },
{ rule: {"id":"a11y/heading-order","title":"Heading levels go down one step at a time: an h2 is followed by an h3, not by an h4.","severity":"moderate","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Choose the level from the structure and set the size with a class or a type token. A component that appears at different depths takes the level as a prop.","source":{"title":"W3C WAI, Page structure tutorial, Headings","url":"https://www.w3.org/WAI/tutorials/page-structure/headings/"}}, impl: m[21].default, project: false },
{ rule: {"id":"a11y/html-lang","title":"The html element names the language of the page in a non-empty lang attribute.","severity":"serious","applies":["html","astro","jsx","svelte"],"stack":[],"requires":[],"fix":"Put a BCP 47 language tag on the root element: `\u003chtml lang=\"en\">`, `\u003chtml lang=\"pl\">`. In Next.js set it in the root layout, in Astro in the layout, in SvelteKit in `src/app.html`. Mark passages in another language with their own `lang`.","source":{"title":"WCAG 2.2, Understanding SC 3.1.1 Language of Page","url":"https://www.w3.org/WAI/WCAG22/Understanding/language-of-page.html"}}, impl: m[22].default, project: false },
{ rule: {"id":"a11y/iframe-title","title":"Every visible iframe has a title that says what it contains (map, video, payment form).","severity":"serious","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Add `title` with a short description of the content: `title=\"Product video: setting up sync\"`, `title=\"Card payment form\"`. Embeds from component libraries usually accept a `title` prop; pass it. Hide purely technical frames with `hidden` or `aria-hidden=\"true\"` and `tabindex=\"-1\"`.","source":{"title":"WCAG 2.2, Understanding SC 4.1.2 Name, Role, Value","url":"https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html"}}, impl: m[23].default, project: false },
{ rule: {"id":"a11y/img-alt","title":"Every img and area element has an alt attribute; a decorative image has alt=\"\".","severity":"critical","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Describe what the image says in this context (`alt=\"Revenue grew 20% in 2026\"`), not what it looks like. For an image that only decorates, write `alt=\"\"` so assistive technology skips it. An image inside a link that has no other text needs the link's purpose as its alt.","source":{"title":"WCAG 2.2, Understanding SC 1.1.1 Non-text Content","url":"https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html"}}, impl: m[24].default, project: false },
{ rule: {"id":"a11y/input-label","title":"Every form field has a programmatic label (label element, aria-label or aria-labelledby); a placeholder is not a label.","severity":"critical","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Pair a visible `\u003clabel for=\"email\">` with `\u003cinput id=\"email\">`, or wrap the field in the label. When the design has no visible label (a search field next to its button), use `aria-label` or `aria-labelledby`; keep a visible label wherever you can.","source":{"title":"WCAG 2.2, Understanding SC 3.3.2 Labels or Instructions","url":"https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html"}}, impl: m[25].default, project: false },
{ rule: {"id":"a11y/justified-text","title":"Body text is aligned to the start, not justified.","severity":"minor","applies":["css","scss","less","html","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Use `text-align: start`. If a printed layout really needs justified text, do it inside `@media print` together with `hyphens: auto` and a correct `lang`.","source":{"title":"WCAG 2.2, Understanding SC 1.4.8 Visual Presentation","url":"https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html"}}, impl: m[26].default, project: false },
{ rule: {"id":"a11y/lang-valid","title":"Every lang value is a valid BCP 47 language tag (\"en\", \"en-GB\", \"pl\"), never \"en_US\" or a language name.","severity":"serious","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Use a BCP 47 tag: language, then optional script and region, joined by hyphens (`en`, `en-GB`, `pt-BR`, `zh-Hant`). When the value comes from the app's locale, convert underscores to hyphens once (`locale.replace('_', '-')`) or use `new Intl.Locale(locale).toString()`.","source":{"title":"WCAG 2.2, Understanding SC 3.1.1 Language of Page","url":"https://www.w3.org/WAI/WCAG22/Understanding/language-of-page.html"}}, impl: m[27].default, project: false },
{ rule: {"id":"a11y/link-is-link","title":"An \u003ca> is a real link with an href; an action is a \u003cbutton>, never \u003ca> without href, href=\"#\" or javascript:.","severity":"serious","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"If it goes somewhere, give it the real URL (`href=\"/pricing\"`, or the router's link component). If it does something on this page (open a menu, submit, toggle), make it `\u003cbutton type=\"button\">` and style it as you like.","source":{"title":"WCAG 2.2, Understanding SC 2.1.1 Keyboard","url":"https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html"}}, impl: m[28].default, project: false },
{ rule: {"id":"a11y/link-text","title":"Link text says where the link goes; \"click here\", \"read more\" and \"here\" do not.","severity":"moderate","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Use the name of the target or the result of following it. When the design needs a short label, extend the accessible name with visually hidden text that starts with the visible words.","source":{"title":"WCAG 2.2, Understanding SC 2.4.4 Link Purpose (In Context)","url":"https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html"}}, impl: m[29].default, project: false },
{ rule: {"id":"a11y/list-children","title":"ul and ol hold only li elements; dl holds dt, dd, or div groups of them.","severity":"moderate","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Make each direct child an `\u003cli>` and put wrappers, dividers and headings inside an item or outside the list. Draw separators with a border or `::before`.","source":{"title":"WHATWG HTML, the ul element (content model)","url":"https://html.spec.whatwg.org/multipage/grouping-content.html#the-ul-element"}}, impl: m[30].default, project: false },
{ rule: {"id":"a11y/menu-not-for-site-nav","title":"Site navigation is a nav with a list of links and disclosure buttons, not role=\"menu\" or role=\"menubar\".","severity":"moderate","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Use `\u003cnav aria-label=\"Main\">` with `\u003cul>` and `\u003ca href>`; mark the current page with `aria-current=\"page\"`; open sub-lists with a `\u003cbutton aria-expanded>` (the disclosure pattern). Keep `role=\"menu\"` for command menus in applications (row actions, editor toolbars) and implement its keys.","source":{"title":"WAI-ARIA Authoring Practices, Disclosure Navigation Menu example","url":"https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/"}}, impl: m[31].default, project: false },
{ rule: {"id":"a11y/nav-label","title":"When a page has more than one nav element, each has its own name.","severity":"moderate","applies":["html","astro","vue","svelte","angular","jsx"],"stack":[],"requires":[],"fix":"Give each `\u003cnav>` a short `aria-label` (\"Main\", \"Breadcrumb\", \"Footer\") or point `aria-labelledby` at a visible heading. Leave out the word \"navigation\": the role already says it.","source":{"title":"ARIA Authoring Practices Guide, Landmark regions, Navigation","url":"https://www.w3.org/WAI/ARIA/apg/patterns/landmarks/examples/navigation.html"}}, impl: m[32].default, project: false },
{ rule: {"id":"a11y/nested-interactive","title":"A button or link holds no other control: no link in a button, no button in a link, no input in either.","severity":"serious","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Put the controls next to each other. For a card that is clickable as a whole, keep one link on the title, stretch it over the card with a positioned `::after`, and raise the other controls above it with `z-index`.","source":{"title":"WHATWG HTML, the button element (content model)","url":"https://html.spec.whatwg.org/multipage/form-elements.html#the-button-element"}}, impl: m[33].default, project: false },
{ rule: {"id":"a11y/no-autoplay-audio","title":"No audio plays automatically; autoplaying video is muted, and any sound longer than 3 seconds can be paused or stopped.","severity":"moderate","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Start media only when the person presses play. A decorative autoplaying video gets `muted` (and `playsinline` on iOS). If audio must start by itself, stop it within 3 seconds or put a pause or mute control first on the page.","source":{"title":"WCAG 2.2, Understanding SC 1.4.2 Audio Control","url":"https://www.w3.org/WAI/WCAG22/Understanding/audio-control.html"}}, impl: m[34].default, project: false },
{ rule: {"id":"a11y/no-click-on-static","title":"A click handler belongs on a button or link; a static element with one also needs a role, tabindex and a key handler.","severity":"serious","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Use `\u003cbutton type=\"button\">` for an action and `\u003ca href>` for navigation; both are focusable, keyboard operable and announced correctly for free. Only when that is impossible, add `role=\"button\"`, `tabindex=\"0\"` and a key handler that runs the action on Enter and Space.","source":{"title":"WCAG 2.2, Understanding SC 2.1.1 Keyboard","url":"https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html"}}, impl: m[35].default, project: false },
{ rule: {"id":"a11y/no-meta-refresh","title":"No meta refresh reloads or redirects the page after a delay; redirect on the server or let people choose.","severity":"serious","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Redirect with an HTTP 301 or 308 from the server (or an instant `content=\"0; url=…\"` where the host allows nothing else). For live data, update the part that changes with script and a polite live region, and offer a pause.","source":{"title":"WCAG 2.2, Understanding SC 2.2.1 Timing Adjustable","url":"https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html"}}, impl: m[36].default, project: false },
{ rule: {"id":"a11y/option-no-interactive","title":"Options in a listbox or combobox popup hold only text and images, never links, buttons or fields.","severity":"serious","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Keep the option to text, icons and images. Put row actions outside the list (a toolbar that acts on the selected option), or switch to the grid pattern when each row needs its own controls.","source":{"title":"WAI-ARIA Authoring Practices, Listbox pattern","url":"https://www.w3.org/WAI/ARIA/apg/patterns/listbox/"}}, impl: m[37].default, project: false },
{ rule: {"id":"a11y/page-title","title":"Every HTML document has a title element that says what the page is about.","severity":"serious","applies":["html","astro"],"stack":[],"requires":[],"fix":"Add `\u003ctitle>` inside `\u003chead>`, most specific part first: `\u003ctitle>Checkout – Example Shop\u003c/title>`. Frameworks set it through their metadata API (Next.js `metadata`, Nuxt `useHead`, SvelteKit `\u003csvelte:head>`); this check reads only plain HTML and Astro documents, and skips a head that renders a component which may set the title.","source":{"title":"WCAG 2.2, Understanding SC 2.4.2 Page Titled","url":"https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html"}}, impl: m[38].default, project: false },
{ rule: {"id":"a11y/paste-allowed","title":"Pasting into a field is never blocked, least of all into a password or code field.","severity":"serious","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Remove the handler. When the field needs a cleaned value, read `event.clipboardData`, normalise the text and put it into the field.","source":{"title":"WCAG 2.2, Understanding SC 3.3.8 Accessible Authentication (Minimum)","url":"https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html"}}, impl: m[39].default, project: false },
{ rule: {"id":"a11y/popup-button-expanded","title":"A control that opens a popup (aria-haspopup or role=\"combobox\") has aria-expanded that follows the open state.","severity":"serious","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Add `aria-expanded=\"false\"` to the trigger and switch it to `true` when the popup opens, from the same state that shows the popup. Close it on Escape and when focus leaves.","source":{"title":"WAI-ARIA Authoring Practices, Menu Button pattern","url":"https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/"}}, impl: m[40].default, project: false },
{ rule: {"id":"a11y/positive-tabindex","title":"No element has a tabindex greater than 0; focus order follows the source order.","severity":"serious","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Use `tabindex=\"0\"` to make a custom control focusable in source order and `tabindex=\"-1\"` for something focused only by script. Change the order by changing the DOM order, not tabindex.","source":{"title":"WCAG 2.2, Understanding SC 2.4.3 Focus Order","url":"https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html"}}, impl: m[41].default, project: false },
{ rule: {"id":"a11y/prefer-native-element","title":"Use the native element instead of a role it already provides (button, a href, input, h1–h6, nav, main, ul, li).","severity":"minor","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Swap the element: `\u003cbutton type=\"button\">`, `\u003ca href>`, `\u003cinput type=\"checkbox\">`, `\u003ch2>`, `\u003cnav>`, `\u003cul>`/`\u003cli>`. Restyle it with CSS (`all: unset` or a reset) if the look is the reason for the `div`. Keep a role only where no native element exists (`tablist`, `switch` on a checkbox, `img` on an `svg`).","source":{"title":"W3C, ARIA in HTML (document conformance requirements for use of ARIA attributes)","url":"https://www.w3.org/TR/html-aria/"}}, impl: m[42].default, project: false },
{ rule: {"id":"a11y/progress-name","title":"Every progress bar and meter has a name that says what is measured.","severity":"serious","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Wrap the element in a `\u003clabel>`, connect one with `for`, or add `aria-label` / `aria-labelledby`. Prefer the native `\u003cprogress>` for a task and `\u003cmeter>` for a quantity over a `\u003cdiv>` with a role.","source":{"title":"ARIA Authoring Practices Guide, Meter pattern","url":"https://www.w3.org/WAI/ARIA/apg/patterns/meter/"}}, impl: m[43].default, project: false },
{ rule: {"id":"a11y/scroll-padding-sticky","title":"A project with a sticky or fixed page header sets scroll-padding or scroll-margin, so the header never covers the focused element.","severity":"moderate","applies":["project"],"stack":[],"requires":[],"fix":"Reserve the height of the bar on the scroll container: `html { scroll-padding-top: calc(var(--header-h) + 0.5rem); }`, with the height in one custom property that the header uses too. For a bar at the bottom use `scroll-padding-bottom`. Then tab through a long page in both directions.","source":{"title":"WCAG 2.2 Technique C43, using CSS scroll-padding to un-obscure content","url":"https://www.w3.org/WAI/WCAG22/Techniques/css/C43"}}, impl: m[45].default, project: true },
{ rule: {"id":"a11y/table-headers","title":"Data tables mark their header cells with th (with scope when needed); layout tables carry role=\"presentation\".","severity":"serious","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Use `\u003cth scope=\"col\">` for column headers (in `\u003cthead>`) and `\u003cth scope=\"row\">` for the first cell of each row when it names the row. Add a `\u003ccaption>`. For tables used only to lay out an email or a legacy page, set `role=\"presentation\"`.","source":{"title":"WCAG 2.2, Understanding SC 1.3.1 Info and Relationships","url":"https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html"}}, impl: m[46].default, project: false },
{ rule: {"id":"a11y/tabs-selected","title":"Every role=\"tab\" carries aria-selected, true on the active tab and false on the others.","severity":"serious","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Bind `aria-selected` to the same state that styles the active tab: `true` on it, `false` on the rest. Give the active tab `tabindex=\"0\"` and the others `tabindex=\"-1\"`, and connect each tab to its panel with `aria-controls` and the panel back with `aria-labelledby`.","source":{"title":"WAI-ARIA Authoring Practices, Tabs pattern","url":"https://www.w3.org/WAI/ARIA/apg/patterns/tabs/"}}, impl: m[47].default, project: false },
{ rule: {"id":"a11y/video-captions","title":"Recorded video with speech or meaningful sound has synchronised captions, for example a \u003ctrack kind=\"captions\">.","severity":"critical","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Ship a WebVTT file and add `\u003ctrack kind=\"captions\" src=\"….vtt\" srclang=\"en\" label=\"English\" default>` inside `\u003cvideo>`. Captions include who speaks and meaningful sounds. A video player library must expose its captions button; a silent background video should carry `muted`.","source":{"title":"WCAG 2.2, Understanding SC 1.2.2 Captions (Prerecorded)","url":"https://www.w3.org/WAI/WCAG22/Understanding/captions-prerecorded.html"}}, impl: m[48].default, project: false },
{ rule: {"id":"a11y/zoom-not-blocked","title":"The viewport never disables zoom (no user-scalable=no, no maximum-scale below 2).","severity":"critical","applies":["html","astro","jsx","svelte","vue"],"stack":[],"requires":[],"fix":"Use `\u003cmeta name=\"viewport\" content=\"width=device-width, initial-scale=1\">` and nothing that limits scaling. In Next.js remove `userScalable: false` and `maximumScale` from the exported `viewport`. Fix layout problems that zoom reveals instead of blocking zoom.","source":{"title":"WCAG 2.2, Understanding SC 1.4.4 Resize Text","url":"https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html"}}, impl: m[49].default, project: false },
{ rule: {"id":"angular/banana-in-box","title":"Two-way binding is written [(prop)], brackets outside; ([prop]) silently binds an event named [prop] instead.","severity":"moderate","applies":["angular"],"stack":["angular"],"requires":[],"fix":"Swap the brackets: `[(ngModel)]=\"name\"` (the \"banana in a box\": parentheses inside square brackets). With a `model()` input on your own component the same syntax binds both ways: `[(value)]=\"query\"`.","source":{"title":"Angular, Two-way binding","url":"https://angular.dev/guide/templates/two-way-binding"}}, impl: m[50].default, project: false },
{ rule: {"id":"angular/control-flow","title":"Templates use the built-in @if, @for and @switch blocks, not the *ngIf, *ngFor and *ngSwitch directives deprecated in v20.","severity":"minor","applies":["angular"],"stack":["angular"],"requires":[],"fix":"Run `ng generate @angular/core:control-flow` to migrate a project, then review the result. By hand: `*ngIf=\"user as u\"` becomes `@if (user; as u) { … }`, `*ngFor=\"let item of items; trackBy: byId\"` becomes `@for (item of items; track item.id) { … } @empty { … }`, and `[ngSwitch]` becomes `@switch (x) { @case (…) { … } }`.","source":{"title":"Angular, Control flow","url":"https://angular.dev/guide/templates/control-flow"}}, impl: m[51].default, project: false },
{ rule: {"id":"angular/for-track-id","title":"An @for block tracks a stable unique field of the item (track item.id), not the item object itself.","severity":"moderate","applies":["angular"],"stack":["angular"],"requires":[],"fix":"Track a field that is unique and stable for the item, such as `track item.id` or `track item.slug`. `track $index` is acceptable only for a static list that never reorders and holds no state. A list of strings or numbers may track the value itself (`track tag`); the check leaves those alone.","source":{"title":"Angular, Control flow (why track in @for blocks is important)","url":"https://angular.dev/guide/templates/control-flow"}}, impl: m[52].default, project: false },
{ rule: {"id":"angular/ng-optimized-image","title":"Static images in Angular templates use NgOptimizedImage (ngSrc with width and height, or fill), not a plain src.","severity":"moderate","applies":["angular"],"stack":["angular"],"requires":[],"fix":"Import `NgOptimizedImage` in the component, replace `src` with `ngSrc`, and give `width` and `height` (the intrinsic size) or `fill` inside a positioned parent. Add `priority` to the main image above the fold and `sizes` to responsive images. Inline base64 images and CSS backgrounds are not supported; leave those as they are.","source":{"title":"Angular, Getting started with NgOptimizedImage","url":"https://angular.dev/guide/image-optimization"}}, impl: m[53].default, project: false },
{ rule: {"id":"angular/router-aria-current","title":"A routerLinkActive link also sets ariaCurrentWhenActive, so the current page is announced, not only styled.","severity":"moderate","applies":["angular"],"stack":["angular"],"requires":[],"fix":"Add `ariaCurrentWhenActive=\"page\"` next to `routerLinkActive` (use `\"step\"`, `\"location\"` or `\"true\"` where those fit better). Angular then sets `aria-current` while the link is active and removes it afterwards.","source":{"title":"Angular, Accessibility best practices (active links identification)","url":"https://angular.dev/best-practices/a11y"}}, impl: m[54].default, project: false },
{ rule: {"id":"angular/table-tbody","title":"Table rows in Angular templates sit inside an explicit tbody (or thead/tfoot); the browser inserts one and hydration fails.","severity":"moderate","applies":["angular"],"stack":["angular"],"requires":[],"fix":"Wrap rows in `\u003ctbody>` (and header rows in `\u003cthead>`) in the template itself. It is valid HTML either way and also keeps the table structure clear for assistive technology.","source":{"title":"Angular, Hydration (valid HTML structure)","url":"https://angular.dev/guide/hydration"}}, impl: m[55].default, project: false },
{ rule: {"id":"astro/client-only-framework","title":"Give client:only the framework of the component (client:only=\"react\"), and a fallback slot for the space it fills.","severity":"moderate","applies":["astro"],"stack":["astro"],"requires":[],"fix":"Name the framework: `client:only=\"react\"` (or `preact`, `vue`, `svelte`, `solid-js`). Put placeholder content with `slot=\"fallback\"` inside the component so the page reserves the space. Prefer `client:load`, `client:idle` or `client:visible` when the component can render on the server.","source":{"title":"Astro docs, Template directives reference (client:only)","url":"https://docs.astro.build/en/reference/directives-reference/"}}, impl: m[56].default, project: false },
{ rule: {"id":"astro/directive-on-framework-component","title":"Put client:* directives only on UI framework components imported into the .astro file, never on Astro components.","severity":"moderate","applies":["astro"],"stack":["astro"],"requires":[],"fix":"For small behaviour on an Astro component, add a `\u003cscript>` inside it (processed and bundled once per page), ideally defining a custom element. For stateful UI, write that part as a framework component and give it the directive where it is used.","source":{"title":"Astro docs, Template directives reference (client directives)","url":"https://docs.astro.build/en/reference/directives-reference/"}}, impl: m[57].default, project: false },
{ rule: {"id":"astro/public-env-secret","title":"Never give a secret the PUBLIC_ prefix; in Astro those variables are built into client code. Declare secrets in astro:env as server secrets.","severity":"serious","applies":["astro","jsx","vue","svelte"],"stack":["astro"],"requires":[],"fix":"Rename it without the prefix and read it only in server code (front matter of an on-demand page, an endpoint, an action). Better, declare it in the `env.schema` of `astro.config` as `envField.string({ context: 'server', access: 'secret' })` and import it from `astro:env/server`; Astro then refuses to put it in a client bundle. Rotate a key that was ever deployed under a public name.","source":{"title":"Astro docs, Using environment variables (PUBLIC_ prefix and astro:env)","url":"https://docs.astro.build/en/guides/environment-variables/"}}, impl: m[59].default, project: false },
{ rule: {"id":"astro/script-processed","title":"Astro script tags carry no attribute but src so they are bundled; is:inline only on purpose, data-* instead of define:vars.","severity":"moderate","applies":["astro"],"stack":["astro"],"requires":[],"fix":"Remove the extra attribute; processed scripts are already modules. Pass server values through `data-*` attributes on an element and read them with `element.dataset` (or define a custom element). When a script must stay inline (an analytics snippet that has to run before anything else), write `is:inline` so the choice is visible. JSON-LD and other data blocks are not scripts and are fine.","source":{"title":"Astro docs, Scripts and event handling (script processing)","url":"https://docs.astro.build/en/guides/client-side-scripts/"}}, impl: m[60].default, project: false },
{ rule: {"id":"astro/server-defer-fallback","title":"A server island (server:defer) has slot=\"fallback\" content of the same size, and receives only small serializable props.","severity":"moderate","applies":["astro"],"stack":["astro"],"requires":[],"fix":"Add a child with `slot=\"fallback\"` (a skeleton or generic version of the same size). Pass ids and small values, not whole objects or arrays; let the island load its own data. Server islands need an adapter installed.","source":{"title":"Astro docs, Server islands (fallback content, passing props)","url":"https://docs.astro.build/en/guides/server-islands/"}}, impl: m[61].default, project: false },
{ rule: {"id":"css/animate-composited","title":"Animations and transitions change transform and opacity, not layout properties such as width, height, top, left or margin.","severity":"moderate","applies":["css","scss","less","html","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Move with `translate`/`transform: translate()`, resize visually with `scale` (with `transform-origin`), fade with `opacity`. For an expanding panel, animate `grid-template-rows` from `0fr` to `1fr` or use a clip, and keep the motion short. Only add `will-change` to fix a measured problem.","source":{"title":"web.dev, How to create high-performance CSS animations","url":"https://web.dev/articles/animations-guide"}}, impl: m[62].default, project: false },
{ rule: {"id":"css/animation-timeline-order","title":"animation-timeline and animation-range come after the animation shorthand, which resets them.","severity":"moderate","applies":["css","scss","less","html","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Order the declarations: `animation` first, then `animation-timeline` and `animation-range`.","source":{"title":"MDN, animation-timeline","url":"https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-timeline"}}, impl: m[63].default, project: false },
{ rule: {"id":"css/asset-url","title":"In a bundled project, url() to images and fonts is a relative path or alias the bundler resolves, not a hard-coded root or public/ path.","severity":"minor","applies":["css","scss","less","html","vue","svelte","astro"],"stack":["vite","webpack","next","nuxt","angular","astro","sveltekit"],"requires":[],"fix":"Keep images and fonts next to the source (`src/assets/…`) and reference them relatively (`url('../assets/hero.jpg')`) or through the project's alias (`@/assets/…`, `~/assets/…`). Keep `public/` for files that must keep their exact name and are not referenced from code (`robots.txt`, `favicon.ico`). In component code, import the file or use the framework's helper (see `js/asset-import`).","source":{"title":"Vite, Static Asset Handling (importing assets, url() in CSS, the public directory)","url":"https://vite.dev/guide/assets"}}, impl: m[64].default, project: false },
{ rule: {"id":"css/closed-overlay-display","title":"display is never set on a dialog or a popover itself, only on its open state ([open], :popover-open), so a closed one stays hidden.","severity":"serious","applies":["css","scss","less","html","vue","svelte","astro","jsx","angular"],"stack":[],"requires":[],"fix":"Move the layout to the open state: `dialog[open] { display: flex }`, `[popover]:popover-open { display: grid }`, or put the flex or grid container on an element inside. With Tailwind write `open:flex` instead of `flex` on the element itself.","source":{"title":"HTML Standard, Rendering, flow content (closed dialogs and popovers)","url":"https://html.spec.whatwg.org/multipage/rendering.html#flow-content-3"}}, impl: m[65].default, project: false },
{ rule: {"id":"css/color-scheme-dark","title":"A site with a dark theme sets color-scheme, so form controls and scrollbars turn dark too.","severity":"moderate","applies":["project"],"stack":[],"requires":[],"fix":"Set `color-scheme: light dark` on `:root` when the theme follows the system, or `color-scheme: dark` in the block of a theme that a person switches on.","source":{"title":"MDN, color-scheme","url":"https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/color-scheme"}}, impl: m[66].default, project: true },
{ rule: {"id":"css/container-query-container","title":"Every @container size query has an ancestor with container-type to measure, and the container name it asks for is declared.","severity":"serious","applies":["project"],"stack":[],"requires":[],"fix":"Declare the container on the parent of the elements you restyle: `container-type: inline-size`, or `container: card / inline-size` when the query names it. An element cannot query itself, so the container is the wrapper, not the component that changes. In Tailwind the class is `@container` (`@container/card` with a name).","source":{"title":"MDN, @container","url":"https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@container"}}, impl: m[67].default, project: true },
{ rule: {"id":"css/container-type-size","title":"Query containers use container-type inline-size; size is only for elements that get their height from elsewhere.","severity":"moderate","applies":["css","scss","less","html","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Use `container-type: inline-size` (or `container: name / inline-size`) to query width. Keep `size` for an element whose height is set independently (`block-size`, `aspect-ratio`, a grid track) when you really need height queries.","source":{"title":"MDN, container-type","url":"https://developer.mozilla.org/en-US/docs/Web/CSS/container-type"}}, impl: m[68].default, project: false },
{ rule: {"id":"css/design-tokens","title":"Colours and spacing come from the project's tokens (custom properties or variables); a literal that has a token, or repeats, is a finding.","severity":"minor","applies":["project"],"stack":[],"requires":[],"fix":"Use the token the project defines: `var(--color-brand)`, `$color-brand` or `@color-brand`. When a colour repeats and no token exists yet, add one on `:root` (or in the Sass tokens file) with a name that says its role, not its hue, and replace the literals. Spacing that equals a step of the spacing scale uses that step.","source":{"title":"MDN, Using CSS custom properties (variables)","url":"https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascading_variables/Using_CSS_custom_properties"}}, impl: m[69].default, project: true },
{ rule: {"id":"css/discrete-transition","title":"A transition of display, overlay or content-visibility says allow-discrete, or the element vanishes before its exit animation.","severity":"moderate","applies":["css","scss","less","html","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Add the keyword to that part of the list: `display 0.2s allow-discrete`, or set `transition-behavior: allow-discrete`. For a dialog or a popover transition `overlay` the same way, so it stays in the top layer while it fades. Browsers without support ignore the declaration, so write the plain transition first.","source":{"title":"MDN, transition-behavior","url":"https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transition-behavior"}}, impl: m[70].default, project: false },
{ rule: {"id":"css/grid-areas-shape","title":"grid-template-areas has the same number of cells in each row, and each name fills one rectangle.","severity":"serious","applies":["css","scss","less","html","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Give each row the same number of names, use `.` for an empty cell, and keep the cells of one area together in a rectangle.","source":{"title":"W3C, CSS Grid Layout 2, named areas","url":"https://www.w3.org/TR/css-grid-2/#grid-template-areas-property"}}, impl: m[71].default, project: false },
{ rule: {"id":"css/has-argument","title":"Never put another :has() or a pseudo-element inside :has(); the browser drops the whole rule.","severity":"moderate","applies":["css","scss","less","html","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Flatten a nested `:has()` into one argument: `.card:has(.media img)` instead of `.card:has(.media:has(img))` when that says the same, or chain two: `.card:has(.media):has(img)`. Style a pseudo-element from outside: `.card:has(.icon)::before`.","source":{"title":"W3C, Selectors Level 4, the relational pseudo-class :has()","url":"https://www.w3.org/TR/selectors-4/#relational"}}, impl: m[72].default, project: false },
{ rule: {"id":"css/icon-from-set","title":"With a generated icon set, CSS uses its icon classes or mixin, never a url() hard-coded to an icon file.","severity":"minor","applies":["css","scss","less","html","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Add the SVG to the icon source folder, rebuild, and use what the build generates: the class (`.icon-search`), the mixin (`@include icons.icon(search)`) or, in markup, the icon component or `\u003cuse href=\"#icon-search\">` (see `html/project-icons` and `html/icon-from-set`). Illustrations and photos are not icons and keep their `url()`.","source":{"title":"MDN, mask-image","url":"https://developer.mozilla.org/en-US/docs/Web/CSS/mask-image"}}, impl: m[73].default, project: false },
{ rule: {"id":"css/import-first","title":"\"@import stands at the top of a stylesheet, before every other rule.\"","severity":"serious","applies":["css"],"stack":[],"requires":[],"fix":"Move the import to the top of the file. To keep the imported styles weaker than the local ones, give them a layer: `@import \"./base.css\" layer(base);`.","source":{"title":"W3C, CSS Cascading and Inheritance 5, the @import rule","url":"https://www.w3.org/TR/css-cascade-5/#at-import"}}, impl: m[74].default, project: false },
{ rule: {"id":"css/keyframes-typo","title":"An animation names keyframes that exist in the project.","severity":"serious","applies":["project"],"stack":[],"requires":[],"fix":"Correct the name, or remove the animation when its keyframes were deleted.","source":{"title":"W3C, CSS Animations 1, animation-name","url":"https://www.w3.org/TR/css-animations-1/#animation-name"}}, impl: m[76].default, project: true },
{ rule: {"id":"css/light-dark-color-scheme","title":"A project that uses light-dark() declares color-scheme (light dark) on :root or in a meta tag, or the dark values never apply.","severity":"moderate","applies":["project"],"stack":[],"requires":[],"fix":"Add `color-scheme: light dark;` to `:root` (or `\u003cmeta name=\"color-scheme\" content=\"light dark\">` in the document head). For a forced theme toggle, set `color-scheme: dark` or `light` on the root element from the toggle.","source":{"title":"MDN, light-dark()","url":"https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/light-dark"}}, impl: m[77].default, project: true },
{ rule: {"id":"css/limited-needs-supports","title":"CSS that only just became Baseline (anchor positioning, scroll-driven animations) sits in @supports with a working fallback.","severity":"moderate","applies":["css","scss","less","html","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Write a working fallback first (a plain `position: absolute` placement, no animation), then the new feature inside `@supports (anchor-name: --a)` or `@supports (animation-timeline: scroll())`. Put motion inside `prefers-reduced-motion: no-preference` as well. Recheck the Baseline status before you remove the fallback.","source":{"title":"MDN, @supports","url":"https://developer.mozilla.org/en-US/docs/Web/CSS/@supports"}}, impl: m[78].default, project: false },
{ rule: {"id":"css/nesting-no-concat","title":"In native CSS nesting, never build class names from \"&\" plus a suffix (&__title); write the full selector.","severity":"serious","applies":["css"],"stack":[],"requires":[],"fix":"Write the full class name as its own rule or nested with a space (`& .card__title` for a descendant), and use `&.modifier` for a compound selector. Keep suffix joining in `.scss` files only, or in a build that runs `postcss-nested`.","source":{"title":"MDN, Using CSS nesting","url":"https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_nesting/Using_CSS_nesting"}}, impl: m[79].default, project: false },
{ rule: {"id":"css/no-fixed-height-text","title":"Boxes that hold text do not combine a fixed height with hidden overflow; use min-height so enlarged or spaced text is not clipped.","severity":"serious","applies":["css","scss","less","html","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Use `min-height` (or `min-block-size`) and padding, and let the content decide the height. To shorten long text on purpose, use `line-clamp` with a way to read the rest. Fixed sizes are fine for media and for boxes whose width is fixed too (avatars, icon buttons). Check by applying the WCAG text-spacing values (line height 1.5, letter spacing 0.12em, word spacing 0.16em, paragraph spacing 2em).","source":{"title":"WCAG 2.2, Understanding SC 1.4.12 Text Spacing","url":"https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html"}}, impl: m[80].default, project: false },
{ rule: {"id":"css/no-float-layout","title":"Page and component layout uses grid or flexbox; float is only for wrapping text around media, and clearfix hacks are gone.","severity":"minor","applies":["css","scss","less","html","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Make the container `display: grid` (two-dimensional layouts, card grids) or `display: flex` (a row or column of items) and space children with `gap`. Delete the clearfix; if a box only has to contain a floated image, give it `display: flow-root`. Keep `float` for an image or quote that text should wrap around.","source":{"title":"MDN, CSS grid layout","url":"https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout"}}, impl: m[81].default, project: false },
{ rule: {"id":"css/no-id-selectors","title":"Style elements by class, not by id; an id selector outweighs any number of classes and makes the rule hard to override.","severity":"minor","applies":["css","scss","html","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Give the element a class and style the class (`.site-header`). Keep ids for fragment links, `for`/`aria-*` references and scripts. When you must target an id you do not control, use the attribute selector `[id=\"widget\"]`, which weighs like a class, or wrap it in `:where(#widget)`.","source":{"title":"MDN, Specificity","url":"https://developer.mozilla.org/en-US/docs/Web/CSS/Specificity"}}, impl: m[82].default, project: false },
{ rule: {"id":"css/no-important","title":"!important appears only in utility classes, user-preference overrides and third-party overrides, never to win a specificity fight.","severity":"minor","applies":["css","scss","less","html","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Put the styles in cascade layers in the order they should win (`@layer reset, base, components, utilities;`), lower the specificity of the rule you are fighting (`:where()`, one class), or move the override into the component. Keep `!important` for single-purpose utilities (`.sr-only`, `.hidden`), user-preference blocks (`prefers-reduced-motion`, `forced-colors`) and overrides of third-party inline styles; mark the last with `fs-ignore css/no-important` and the reason.","source":{"title":"MDN, !important","url":"https://developer.mozilla.org/en-US/docs/Web/CSS/important"}}, impl: m[83].default, project: false },
{ rule: {"id":"css/no-magic-numbers","title":"Offsets and spacing use the project's spacing scale or come from layout; hand-tuned one-off values such as top -7px are a finding.","severity":"minor","applies":["project"],"stack":[],"requires":[],"fix":"Use a step of the scale (`var(--space-3)`), or derive the value from what it depends on: `calc(-1 * var(--space-1))`, `gap` in a flex or grid parent instead of nudged margins, alignment (`align-items`, `place-self`) instead of offsets, `em` when it should follow the font. If a value truly is a one-off, say why in a comment with `fs-ignore css/no-magic-numbers`.","source":{"title":"MDN, Using CSS custom properties (variables)","url":"https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascading_variables/Using_CSS_custom_properties"}}, impl: m[84].default, project: true },
{ rule: {"id":"css/no-stale-prefixes","title":"No hand-written vendor prefixes for features browsers support unprefixed (border-radius, transitions, transforms, flexbox, gradients).","severity":"minor","applies":["css","scss","less","html","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Write the standard property and value. If the project still supports a browser that needs a prefix, let Autoprefixer add it at build time from the project's browserslist. Keep the few prefixes that are still required, such as `-webkit-line-clamp` with `display: -webkit-box` and `-webkit-box-orient`.","source":{"title":"MDN, Vendor prefix","url":"https://developer.mozilla.org/en-US/docs/Glossary/Vendor_Prefix"}}, impl: m[85].default, project: false },
{ rule: {"id":"css/property-descriptors","title":"An @property rule has syntax, inherits and (unless the syntax is \"*\") initial-value; without them it is ignored as a whole.","severity":"moderate","applies":["css","scss","less","html","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Write all three descriptors: `syntax: \"\u003cangle>\"; inherits: false; initial-value: 0deg;`. The initial value must be a plain value with no `var()`.","source":{"title":"MDN, @property","url":"https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@property"}}, impl: m[86].default, project: false },
{ rule: {"id":"css/reduced-motion","title":"Non-essential motion (entrance animations, parallax, smooth scrolling) respects prefers-reduced-motion.","severity":"moderate","applies":["project"],"stack":[],"requires":[],"fix":"Put non-essential motion inside `@media (prefers-reduced-motion: no-preference)`, or replace it under `(prefers-reduced-motion: reduce)` with a short fade or nothing. With Tailwind use `motion-safe:` and `motion-reduce:`; with an animation library use its reduced-motion option (for example Motion's `MotionConfig reducedMotion=\"user\"`). Prefer toning motion down to a blanket `animation: none !important`, which can leave scripts waiting for `animationend`.","source":{"title":"MDN, prefers-reduced-motion","url":"https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion"}}, impl: m[87].default, project: true },
{ rule: {"id":"css/rem-helper","title":"Font sizes and spacing use the project's px-to-rem helper (its rem function), not raw px.","severity":"minor","applies":["scss","less","vue","svelte","astro"],"stack":[],"requires":["rem-function"],"fix":"Wrap the value in the project's helper: `rem-calc(16px)` instead of `16px` (the helper is `the px-to-rem function`, defined in `the project's Sass functions`). Hairlines (`1px` borders) and `0` stay as they are.","source":{"title":"WCAG 2.2, Understanding SC 1.4.4 Resize Text","url":"https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html"}}, impl: m[88].default, project: false },
{ rule: {"id":"css/rem-units","title":"Font sizes are written in rem (or em), never px, in projects without a rem helper; with one, css/rem-helper applies.","severity":"minor","applies":["css","scss","less","html","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Write font sizes in `rem` (or `em` inside a component that should follow its parent): `16px` is `1rem` at the default size. Fluid sizes keep rem bounds: `clamp(1rem, 0.9rem + 0.5vw, 1.25rem)`. When the profile records a px-to-rem function (helper `rem-function`, for example Foundation's `rem-calc()`), this rule steps aside and `css/rem-helper` asks for that function instead; with a build step that converts px (`px-to-rem-build`) px in the source is the convention.","source":{"title":"MDN, CSS values and units (relative length units)","url":"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Values_and_units"}}, impl: m[89].default, project: false },
{ rule: {"id":"css/starting-style-order","title":"Put @starting-style after the rule it belongs to, or last inside it; placed before, it is overridden and nothing animates.","severity":"moderate","applies":["css","scss","less","html","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Put the `@starting-style` block after the rule that sets the final values, or nest it as the last thing inside that rule.","source":{"title":"MDN, @starting-style","url":"https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@starting-style"}}, impl: m[90].default, project: false },
{ rule: {"id":"css/token-typo","title":"A var() without a fallback names a custom property that the project defines.","severity":"serious","applies":["project"],"stack":[],"requires":[],"fix":"Use the name that exists. When the token is new, define it on `:root` with the others first.","source":{"title":"W3C, CSS Custom Properties, invalid variables","url":"https://www.w3.org/TR/css-variables-1/#invalid-variables"}}, impl: m[75].default, project: true },
{ rule: {"id":"css/unitless-line-height","title":"line-height is a unitless number (for example 1.5), never px, em or a percentage, so it scales with each element's font size.","severity":"minor","applies":["css","scss","less","html","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Write the ratio: `line-height: 1.5` for body text (at least 1.5 for paragraphs), about `1.1`–`1.3` for headings. To centre one line in a control, use padding or flex alignment, not a `line-height` equal to the height. With design tokens, keep the token unitless too (`--leading-body: 1.5`).","source":{"title":"MDN, line-height (values, and the example \"Prefer unitless numbers for line-height values\")","url":"https://developer.mozilla.org/en-US/docs/Web/CSS/line-height"}}, impl: m[91].default, project: false },
{ rule: {"id":"css/view-transition-name-unique","title":"Items of a rendered list never share one fixed view-transition-name; two visible elements with the same name cancel the transition.","severity":"moderate","applies":["jsx","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Build the name from the item: `viewTransitionName: `card-${id}``, or name only the item that was clicked, just before the transition starts. Use `view-transition-class` to style them all together.","source":{"title":"MDN, view-transition-name","url":"https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/view-transition-name"}}, impl: m[92].default, project: false },
{ rule: {"id":"css/z-index-scale","title":"z-index values come from a named scale (custom properties or Sass variables), not ad hoc numbers such as 999 or 9999.","severity":"minor","applies":["project"],"stack":[],"requires":[],"fix":"Define the layers once, in order, and use the names: `--z-dropdown: 1000; --z-modal: 1100; --z-toast: 1200;` (or a Sass map). Inside a component keep small local values (below 10) and create a stacking context with `isolation: isolate` instead of raising the number. When the project already has a scale, the fix names it.","source":{"title":"MDN, z-index","url":"https://developer.mozilla.org/en-US/docs/Web/CSS/z-index"}}, impl: m[93].default, project: true },
{ rule: {"id":"design/emoji-icon","title":"Icons come from the project's icon set; an emoji is not an icon.","severity":"minor","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Use an icon of the project's set (see `fe-icons`), hide it with `aria-hidden=\"true\"` and give the control a text or an `aria-label`. Emoji that people write themselves, such as reactions, are content and stay.","source":{"title":"Unicode, UTS 51, Unicode Emoji (presentation differs per vendor)","url":"https://www.unicode.org/reports/tr51/"}}, impl: m[94].default, project: false },
{ rule: {"id":"design/line-height","title":"Body text has a line height of about 1.5; tight values are for headings.","severity":"minor","applies":["css","scss","less","html","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Set `line-height: 1.5` on `body` and a smaller value (1.1 to 1.25) on large headings. The wider the column, the more space the lines need.","source":{"title":"MDN, line-height (accessibility)","url":"https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/line-height"}}, impl: m[95].default, project: false },
{ rule: {"id":"design/placeholder-copy","title":"No page ships with lorem ipsum; real words decide the layout.","severity":"moderate","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Write the real sentence, even as a first draft, and try the shortest, the longest and the missing value. If the words are not known yet, ask for them and leave the block out until they are.","source":{"title":"GOV.UK, Writing for GOV.UK","url":"https://www.gov.uk/guidance/content-design/writing-for-gov-uk"}}, impl: m[96].default, project: false },
{ rule: {"id":"design/tiny-text","title":"No interface text is smaller than 12px; body text starts at 16px.","severity":"moderate","applies":["css","scss","less","html","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Use the smallest step of the type scale, 12px (`0.75rem`) or more, and create the difference with weight, colour or space. If the text does not fit, cut words before size.","source":{"title":"U.S. Web Design System, Typography","url":"https://designsystem.digital.gov/components/typography/"}}, impl: m[97].default, project: false },
{ rule: {"id":"email/absolute-urls","title":"Images and links in an email have a full https address.","severity":"critical","applies":["html","jsx"],"stack":[],"requires":[],"fix":"Write `https://…` in full, from one constant with the address of your site. The preview server of a template tool hides this mistake, because there the short path works.","source":{"title":"Can I email, img","url":"https://www.caniemail.com/features/html-img/"}}, impl: m[99].default, project: false },
{ rule: {"id":"email/layout-table-role","title":"A table that only makes the layout of an email has role='presentation'.","severity":"moderate","applies":["html","jsx"],"stack":[],"requires":[],"fix":"Put `role=\"presentation\"` on every table used for layout. A table with real data, such as the lines of an invoice, keeps its role and gets `\u003cth scope=\"col\">`.","source":{"title":"W3C, Tables tutorial, layout tables","url":"https://www.w3.org/WAI/tutorials/tables/tips/"}}, impl: m[100].default, project: false },
{ rule: {"id":"email/no-flex-grid","title":"The layout of an email uses tables and inline-block, not flexbox, grid or positioning.","severity":"serious","applies":["html","jsx"],"stack":[],"requires":[],"fix":"Build columns with a table, or with `inline-block` cells that wrap on a narrow screen. In React Email use `Row` and `Column`, in MJML `mj-section` and `mj-column`.","source":{"title":"Can I email, display:flex","url":"https://www.caniemail.com/features/css-display-flex/"}}, impl: m[101].default, project: false },
{ rule: {"id":"email/style-in-head","title":"The style blocks of an email stand in the head and stay under 16,384 characters together.","severity":"serious","applies":["html"],"stack":[],"requires":[],"fix":"Move the blocks to the head, send only the rules the message uses, and put what must never be lost (colours, sizes, padding) inline.","source":{"title":"Gmail, CSS support","url":"https://developers.google.com/workspace/gmail/design/css"}}, impl: m[102].default, project: false },
{ rule: {"id":"html/button-type","title":"Every button states its type (button, submit or reset); the default is submit.","severity":"minor","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Write `type=\"button\"` on every button that runs script, and `type=\"submit\"` on the one that submits, so intent is visible in the markup.","source":{"title":"MDN, the button element (type)","url":"https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button"}}, impl: m[103].default, project: false },
{ rule: {"id":"html/constraint-attr-type","title":"Validation attributes match the input type (pattern and maxlength on text-like types, min, max and step on number and date types).","severity":"moderate","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Use the attributes the type supports: for numbers and dates `min`, `max` and `step`; for text, email, URL, phone, search and password `pattern`, `minlength` and `maxlength`. For a code of digits, switch to `type=\"text\" inputmode=\"numeric\"` with `pattern`. Always validate on the server as well.","source":{"title":"HTML Standard, input type attribute summary (which attributes apply to which type)","url":"https://html.spec.whatwg.org/multipage/input.html#concept-input-apply"}}, impl: m[104].default, project: false },
{ rule: {"id":"html/details-summary","title":"The first child of a details element is its summary.","severity":"moderate","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Start each `\u003cdetails>` with a `\u003csummary>` that names what opens. A heading may go inside the summary.","source":{"title":"WHATWG HTML, the details element (content model)","url":"https://html.spec.whatwg.org/multipage/interactive-elements.html#the-details-element"}}, impl: m[105].default, project: false },
{ rule: {"id":"html/doctype","title":"Every HTML document starts with \u003c!doctype html> so the browser renders it in standards mode.","severity":"moderate","applies":["html"],"stack":[],"requires":[],"fix":"Make `\u003c!doctype html>` the very first line of every HTML document (case does not matter). Partial templates and framework components do not need it.","source":{"title":"WHATWG HTML, the DOCTYPE","url":"https://html.spec.whatwg.org/multipage/syntax.html#the-doctype"}}, impl: m[106].default, project: false },
{ rule: {"id":"html/duplicate-id","title":"An id is used once in a document.","severity":"serious","applies":["html"],"stack":[],"requires":[],"fix":"Rename one of them. In components generate ids (`useId` in React and Vue, `$props.id()` in Svelte) instead of writing them.","source":{"title":"WHATWG HTML, the id attribute","url":"https://html.spec.whatwg.org/multipage/dom.html#the-id-attribute"}}, impl: m[107].default, project: false },
{ rule: {"id":"html/icon-from-set","title":"When the project has an icon set (sprite, icon classes or an Icon component), markup uses it, never a hard-coded path to an icon file.","severity":"minor","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Use the project's own set (the `icon-sprite` helper in `.frontend-skills/profile.json`, or the component or classes the file already uses): its component (`\u003cIcon name=\"close\" />`, `\u003cSvgIcon name=\"close\" />`, `\u003cmat-icon svgIcon=\"close\">`, `\u003cIcon name=\"close\" />` from `astro-icon`), its classes (`\u003ci class=\"icon icon-close\" aria-hidden=\"true\">\u003c/i>`), or a `\u003cuse href=\"#icon-close\">` of the generated sprite. Add a new icon by dropping its SVG into the source folder (for example `src/icons/`) and rebuilding; never copy it into `public/` and link it. Decorative icons get `aria-hidden=\"true\"`; an icon-only button gets an accessible name on the button.\n\nProjects whose profile records the `icon-classes` helper are covered by `html/project-icons` instead.","source":{"title":"MDN, the SVG use element (referencing a symbol)","url":"https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/use"}}, impl: m[108].default, project: false },
{ rule: {"id":"html/input-type","title":"An input for an email address, phone number or URL uses type email, tel or url, not text.","severity":"minor","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Use `type=\"email\"`, `type=\"tel\"` or `type=\"url\"` and keep the matching `autocomplete` token. For digits that are not quantities (codes, card numbers) use `type=\"text\"` with `inputmode=\"numeric\"` (see `html/no-number-for-codes`).","source":{"title":"HTML Standard, the input element (states of the type attribute)","url":"https://html.spec.whatwg.org/multipage/input.html#states-of-the-type-attribute"}}, impl: m[109].default, project: false },
{ rule: {"id":"html/invoker-target","title":"popovertarget and commandfor sit on a button, name an element that exists, and ask for something that element can do.","severity":"serious","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Put the attributes on `\u003cbutton type=\"button\">`. Point them at the id of an element in the same tree: a `popover` element for `popovertarget`, `show-popover`, `hide-popover` and `toggle-popover`; a `\u003cdialog>` for `show-modal`, `close` and `request-close`. A command of your own starts with two hyphens (`--rotate`) and is handled in a `command` event. `command` and `commandfor` always come together.","source":{"title":"HTML Standard, the button element (commandfor and command)","url":"https://html.spec.whatwg.org/multipage/form-elements.html#the-button-element"}}, impl: m[110].default, project: false },
{ rule: {"id":"html/nested-form","title":"A form is never placed inside another form.","severity":"serious","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Move the inner form out and connect its controls with the `form` attribute, or make the inner part a group of buttons that call the server on their own.","source":{"title":"WHATWG HTML, the form element (content model)","url":"https://html.spec.whatwg.org/multipage/forms.html#the-form-element"}}, impl: m[111].default, project: false },
{ rule: {"id":"html/no-number-for-codes","title":"Codes made of digits (postal codes, card numbers, one-time codes, PINs) use type text with inputmode numeric, not type number.","severity":"moderate","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Use `type=\"text\"` with `inputmode=\"numeric\"` for the digit keyboard, the right `autocomplete` token (`postal-code`, `cc-number`, `one-time-code`) and, when the format is fixed, `pattern` with a visible hint. Keep `type=\"number\"` for amounts, ages and counts.","source":{"title":"HTML Standard, Number state (type=number)","url":"https://html.spec.whatwg.org/multipage/input.html#number-state-(type=number)"}}, impl: m[112].default, project: false },
{ rule: {"id":"html/password-autocomplete","title":"Password fields say current-password (sign-in) or new-password (sign-up, change) in autocomplete, and never use autocomplete off.","severity":"moderate","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Use `autocomplete=\"current-password\"` on sign-in and on the \"current password\" field of a change form, `autocomplete=\"new-password\"` on sign-up and on the new password fields, and `autocomplete=\"username\"` on the account field next to them. Allow paste.","source":{"title":"HTML Standard, Autofill (autofill field names)","url":"https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#autofill"}}, impl: m[113].default, project: false },
{ rule: {"id":"html/picture-img","title":"Every picture element ends with an img that has src, alt, width and height; source elements alone render nothing.","severity":"serious","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Put an `\u003cimg>` last inside the picture with the fallback `src`, the `alt`, `width` and `height`; `\u003csource type=\"image/avif\">` and `\u003csource media=\"…\">` before it offer the alternatives.","source":{"title":"HTML Standard, the picture element","url":"https://html.spec.whatwg.org/multipage/embedded-content.html#the-picture-element"}}, impl: m[114].default, project: false },
{ rule: {"id":"html/project-icons","title":"Icons use the project's generated icon classes (its icon classes), not separate SVG image files.","severity":"minor","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":["icon-classes"],"fix":"Use the generated class: `\u003ci class=\"icon-\u003cname>\" aria-hidden=\"true\">\u003c/i>` and give the control a text label (visible, or `aria-label` on the button). A new icon is added as an SVG in `the icon source folder` and the build is run again.","source":{"title":"MDN, aria-hidden","url":"https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-hidden"}}, impl: m[115].default, project: false },
{ rule: {"id":"html/required-select-placeholder","title":"A required single-choice select starts with an empty placeholder option (value=\"\"), so the required check can fail.","severity":"moderate","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Make the first option a placeholder with an empty value: `\u003coption value=\"\">Choose a country\u003c/option>`. The HTML standard requires it on a required select with one visible row. Keep the label; the placeholder is not a label.","source":{"title":"HTML Standard, the select element (placeholder label option)","url":"https://html.spec.whatwg.org/multipage/form-elements.html#placeholder-label-option"}}, impl: m[116].default, project: false },
{ rule: {"id":"html/valid-nesting","title":"A paragraph holds only phrasing content: no div, list, heading, table or another p inside a p.","severity":"serious","applies":["html","vue","svelte","astro","jsx","angular"],"stack":[],"requires":[],"fix":"Use a `\u003cdiv>` for the outer element, or end the paragraph before the block starts. In components that receive children, render a `\u003cdiv>` unless you control what goes in.","source":{"title":"WHATWG HTML, the p element","url":"https://html.spec.whatwg.org/multipage/grouping-content.html#the-p-element"}}, impl: m[117].default, project: false },
{ rule: {"id":"i18n/dir-rtl","title":"Pages in right-to-left languages (Arabic, Hebrew, Persian, Urdu) set dir=\"rtl\" on html together with lang.","severity":"serious","applies":["html","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Set `dir` in markup, not in CSS: `\u003chtml lang=\"ar\" dir=\"rtl\">`, from the same locale data that sets `lang` (a list of right-to-left languages, or `Intl.Locale` text info where the runtime has it). Write layout with logical properties so it mirrors without extra CSS. Use `dir=\"auto\"` on fields and elements that show user-generated text.","source":{"title":"W3C Internationalization, Structural markup and right-to-left text in HTML","url":"https://www.w3.org/International/questions/qa-html-dir"}}, impl: m[118].default, project: false },
{ rule: {"id":"i18n/explicit-locale","title":"Intl formatters and toLocale*String() receive the app's active locale instead of relying on the runtime default.","severity":"minor","applies":["jsx","vue","svelte","astro","html"],"stack":[],"requires":[],"fix":"Pass the locale the app uses for its messages (from the router, the i18n library or `\u003chtml lang>`), and set `timeZone` explicitly when rendering dates on the server.","source":{"title":"MDN, Intl (locales argument)","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl#locales_argument"}}, impl: m[119].default, project: false },
{ rule: {"id":"i18n/intl-format","title":"Dates, times, numbers and prices are formatted with Intl for the user's locale, never assembled from parts.","severity":"moderate","applies":["jsx","vue","svelte","astro","html"],"stack":[],"requires":[],"fix":"Create formatters once per locale and reuse them: `new Intl.DateTimeFormat(locale, { dateStyle: 'medium' })`, `new Intl.NumberFormat(locale, { style: 'currency', currency })`, `Intl.RelativeTimeFormat` for \"3 days ago\", `Intl.ListFormat` for \"A, B and C\". Keep machine formats (ISO 8601 in `datetime`, APIs) separate from display.","source":{"title":"MDN, Intl.DateTimeFormat","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat"}}, impl: m[120].default, project: false },
{ rule: {"id":"i18n/no-string-concat","title":"User-facing sentences are one message with placeholders, never joined from translated fragments and values.","severity":"moderate","applies":["jsx","vue","svelte","astro","html"],"stack":[],"requires":[],"fix":"Write the whole sentence as one message with named placeholders and let the library insert the values: `t('cart.items', { count })` with `\"You have {count, plural, one {# item} other {# items}}\"`. Pass components for links and emphasis through the library's rich text API instead of splitting the string.","source":{"title":"W3C Internationalization, Working with composite messages","url":"https://www.w3.org/International/articles/composite-messages/"}}, impl: m[121].default, project: false },
{ rule: {"id":"i18n/plural-rules","title":"Plurals use the locale's plural rules (ICU plural or Intl.PluralRules), never count === 1 ? singular : plural.","severity":"moderate","applies":["jsx","vue","svelte","astro","html"],"stack":[],"requires":[],"fix":"Put the plural in the message: `{count, plural, one {# file} other {# files}}` in ICU syntax (react-intl, FormatJS, vue-i18n with ICU, next-intl, Paraglide) and give translators every category their language needs. Without a library, select the form with `new Intl.PluralRules(locale).select(n)`.","source":{"title":"MDN, Intl.PluralRules","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/PluralRules"}}, impl: m[122].default, project: false },
{ rule: {"id":"js/asset-import","title":"In a bundled project, images, fonts and media in component markup are imported or use the base-path helper, not hard-coded root paths.","severity":"moderate","applies":["jsx","vue","svelte","astro"],"stack":["vite","next","nuxt","sveltekit","astro","webpack"],"requires":[],"fix":"Import the file from the source tree (`import hero from './hero.jpg'`) and use the result, or the framework's image component with that import (`next/image`, Astro `\u003cImage>`, `@nuxt/image`, SvelteKit `enhanced:img`). For files that must stay in `public/`, build the URL with the base helper: `import.meta.env.BASE_URL` (Vite, Astro), `asset()` from `$app/paths` (SvelteKit), `useRuntimeConfig().app.baseURL` (Nuxt), the configured `basePath` (Next.js). Vue templates may use relative or `@/` paths, which the compiler turns into imports. Icons follow `html/icon-from-set`.","source":{"title":"Vite, Building for production (public base path and import.meta.env.BASE_URL)","url":"https://vite.dev/guide/build#public-base-path"}}, impl: m[123].default, project: false },
{ rule: {"id":"js/document-write","title":"Never insert content with document.write; create elements or load scripts with the DOM.","severity":"moderate","applies":["jsx","html","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Create elements (`document.createElement`, `append`, `textContent`) or use a `\u003ctemplate>`. Load a third-party script with `\u003cscript async src>` or by appending a script element.","source":{"title":"MDN, Document.write() (warning and notes)","url":"https://developer.mozilla.org/en-US/docs/Web/API/Document/write"}}, impl: m[124].default, project: false },
{ rule: {"id":"js/feature-detect","title":"Test for the feature you need (in, CSS.supports, matchMedia), not the browser name in navigator.userAgent.","severity":"minor","applies":["jsx","html","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Check the capability itself: `'share' in navigator`, `CSS.supports('container-type: inline-size')`, `matchMedia('(pointer: coarse)')`, or `@supports` in CSS. Read the user agent only for logging or analytics, and mark that line with `fs-ignore js/feature-detect`.","source":{"title":"MDN, Implementing feature detection","url":"https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Testing/Feature_detection"}}, impl: m[125].default, project: false },
{ rule: {"id":"js/fetch-check-ok","title":"After fetch, check response.ok (or the status) before reading the body; fetch does not reject on 404 or 500.","severity":"moderate","applies":["jsx","html","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Check `res.ok` (or `res.status`) and throw an `Error` with the status when it is false; show an error state where the call is used. A shared helper (`getJson(url)`) that does this once is the simplest way to keep every call right; passing the response to such a helper counts as a check.","source":{"title":"MDN, Window.fetch() (the promise rejects only on network errors)","url":"https://developer.mozilla.org/en-US/docs/Web/API/Window/fetch"}}, impl: m[126].default, project: false },
{ rule: {"id":"js/motion-reduced","title":"Movement started from a script checks prefers-reduced-motion first.","severity":"moderate","applies":["jsx","html","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Read the preference once with `matchMedia('(prefers-reduced-motion: reduce)').matches` and pass `behavior: 'auto'` or skip the animation. For in-page links prefer `scroll-behavior: smooth` in CSS inside `@media (prefers-reduced-motion: no-preference)`.","source":{"title":"WCAG 2.2, technique SCR40","url":"https://www.w3.org/WAI/WCAG22/Techniques/client-side-script/SCR40"}}, impl: m[127].default, project: false },
{ rule: {"id":"js/no-empty-catch","title":"A catch block never swallows an error silently; handle it, report it, or say in a comment why it is safe to ignore.","severity":"moderate","applies":["jsx","html","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Show the user a recoverable state (an error message with a retry), report the error to your logger, or rethrow it with context (`throw new Error('Saving failed', { cause: err })`). If ignoring it is correct (an optional feature that may be missing), write a comment in the block that says why.","source":{"title":"MDN, try...catch","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch"}}, impl: m[128].default, project: false },
{ rule: {"id":"js/no-eval","title":"Never run strings as code - no eval, new Function, or a string as the first argument of setTimeout or setInterval.","severity":"serious","applies":["jsx","html","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Pass functions, not strings: `setTimeout(save, 500)`. Parse data with `JSON.parse`, look values up in an object or `Map` instead of building property names as code, and use a template or the DOM for markup.","source":{"title":"MDN, eval() (never use direct eval)","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/eval"}}, impl: m[129].default, project: false },
{ rule: {"id":"js/no-inline-handlers","title":"Attach event handlers from script with addEventListener, not with onclick=\"...\" attributes in HTML.","severity":"moderate","applies":["html","astro"],"stack":[],"requires":[],"fix":"Give the element a hook (`id`, a class or a `data-` attribute) and attach the handler from a module: `button.addEventListener('click', save)`. For many similar elements, add one listener to their container and find the target with `event.target.closest()`. Framework handlers (`onClick={...}`, `@click`, `(click)`) are not inline attributes and are fine.","source":{"title":"MDN, Introduction to events (inline event handlers - don't use these)","url":"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Events"}}, impl: m[130].default, project: false },
{ rule: {"id":"js/no-native-dialogs","title":"The page asks and informs with its own dialog or status message, not with alert, confirm or prompt.","severity":"moderate","applies":["jsx","html","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Show the result of an action next to it with a status message. Ask before a destructive action in a `\u003cdialog>` opened with `showModal()`, with the action named on the button. Prefer undo to a question when the action can be reversed.","source":{"title":"MDN, Window alert()","url":"https://developer.mozilla.org/en-US/docs/Web/API/Window/alert"}}, impl: m[131].default, project: false },
{ rule: {"id":"js/no-var","title":"Declare variables with const, or let when they are reassigned; never with var.","severity":"minor","applies":["jsx","html","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Use `const` by default and `let` for a value you reassign. Both are block scoped, cannot be redeclared and throw when read before their declaration. Load the script as a module so top-level names stay out of the global object.","source":{"title":"MDN, var (description of hoisting and function scope)","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/var"}}, impl: m[132].default, project: false },
{ rule: {"id":"js/passive-listeners","title":"Mark touchstart, touchmove and wheel listeners { passive true } unless the handler really calls preventDefault().","severity":"moderate","applies":["jsx","html","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Pass `{ passive: true }` as the third argument when the handler only reads the event. When it must block scrolling (a custom drag), pass `{ passive: false }` explicitly so the intent is visible, and prefer CSS `touch-action` or `overscroll-behavior` where they can do the job.","source":{"title":"MDN, EventTarget.addEventListener() (improving scroll performance with passive listeners)","url":"https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener"}}, impl: m[133].default, project: false },
{ rule: {"id":"js/strict-equality","title":"Compare with === and !==; loose == and != convert types first (x == null as a deliberate null-or-undefined test is the exception).","severity":"minor","applies":["jsx","html","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Use `===` and `!==`, and convert explicitly where the types differ (`Number(input.value) === 3`). Keep `x == null` only where you mean \"null or undefined\", or write `x === null || x === undefined`.","source":{"title":"MDN, Equality comparisons and sameness","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Equality_comparisons_and_sameness"}}, impl: m[134].default, project: false },
{ rule: {"id":"js/throw-error-objects","title":"Throw and reject with Error objects (or subclasses), never with strings or plain objects.","severity":"minor","applies":["jsx","html","vue","svelte","astro"],"stack":[],"requires":[],"fix":"`throw new Error('Load failed', { cause: err })`, or a subclass (`class HttpError extends Error`) when callers need to tell errors apart. Reject promises with `Error` objects as well.","source":{"title":"MDN, throw (throwing an object)","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/throw"}}, impl: m[135].default, project: false },
{ rule: {"id":"js/view-transition-guard","title":"A view transition is an extra; the update runs in browsers without document.startViewTransition too.","severity":"moderate","applies":["jsx","html","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Test for the method and run the update directly without it. A small helper keeps the test in one place.","source":{"title":"MDN, Document startViewTransition()","url":"https://developer.mozilla.org/en-US/docs/Web/API/Document/startViewTransition"}}, impl: m[136].default, project: false },
{ rule: {"id":"native/font-scaling","title":"Text grows with the text size of the system: allowFontScaling stays on and no fixed height cuts it.","severity":"serious","applies":["jsx"],"stack":["react-native"],"requires":[],"fix":"Remove `allowFontScaling={false}`. Where a very large size breaks a dense part, such as a tab bar, limit it with `maxFontSizeMultiplier` of 1.5 or more, and use `minHeight` instead of `height` around text.","source":{"title":"React Native, Text, allowFontScaling","url":"https://reactnative.dev/docs/text#allowfontscaling"}}, impl: m[137].default, project: false },
{ rule: {"id":"native/pressable-name","title":"A pressable that shows only an icon or an image has an accessibility label.","severity":"serious","applies":["jsx"],"stack":["react-native"],"requires":[],"fix":"Add `accessibilityLabel` (or `aria-label`) with the action and its object, \"Delete the photo\", not the name of the picture, \"trash\".","source":{"title":"React Native, Accessibility","url":"https://reactnative.dev/docs/accessibility"}}, impl: m[138].default, project: false },
{ rule: {"id":"native/pressable-role","title":"A pressable says what it is: role='button', 'link', 'checkbox' or another role.","severity":"moderate","applies":["jsx"],"stack":["react-native"],"requires":[],"fix":"Set `role`: `button` for an action, `link` for navigation, `checkbox`, `switch` or `radio` with `aria-checked` for a choice. In a shared component set it once.","source":{"title":"React Native, Accessibility, role","url":"https://reactnative.dev/docs/accessibility#role"}}, impl: m[139].default, project: false },
{ rule: {"id":"native/safe-area","title":"The safe area comes from react-native-safe-area-context, not from the deprecated SafeAreaView.","severity":"serious","applies":["jsx"],"stack":["react-native"],"requires":[],"fix":"Put `SafeAreaProvider` at the root and use `SafeAreaView` or `useSafeAreaInsets` from `react-native-safe-area-context`. Give lists the bottom inset as `contentContainerStyle` padding, so the content scrolls under the bar and ends above it.","source":{"title":"React Native, SafeAreaView (deprecated)","url":"https://reactnative.dev/docs/safeareaview"}}, impl: m[140].default, project: false },
{ rule: {"id":"native/text-in-view","title":"Text stands inside a Text component, never directly inside a View.","severity":"critical","applies":["jsx"],"stack":["react-native"],"requires":[],"fix":"Wrap the words in `\u003cText>`. Check also `{count && \u003cBadge />}`: with `count` 0 the number itself is rendered; write `{count > 0 && \u003cBadge />}`.","source":{"title":"React Native, Text, containers","url":"https://reactnative.dev/docs/text#containers"}}, impl: m[141].default, project: false },
{ rule: {"id":"native/virtualized-list","title":"A long list is a FlatList or SectionList, not .map() inside a ScrollView.","severity":"moderate","applies":["jsx"],"stack":["react-native"],"requires":[],"fix":"Use `FlatList` (or `SectionList`) with `keyExtractor`, and what stood above the list as `ListHeaderComponent`. A short list of fixed length, such as five filters, may stay: say so with `fs-ignore native/virtualized-list` and the reason.","source":{"title":"React Native, ScrollView","url":"https://reactnative.dev/docs/scrollview"}}, impl: m[142].default, project: false },
{ rule: {"id":"next/async-params","title":"Await params and searchParams in App Router pages, layouts and generateMetadata; Next.js 16 removed synchronous access.","severity":"serious","applies":["jsx"],"stack":["next"],"requires":[],"fix":"`const { slug } = await params` in an async Server Component (and in `generateMetadata`); in a Client Component page, `const { slug } = use(params)`. Type the props with the generated helpers (`PageProps\u003c'/blog/[slug]'>`, `LayoutProps`) from `npx next typegen`, or run the `next-async-request-api` codemod. `generateImageMetadata` and `generateStaticParams` keep synchronous values.","source":{"title":"Next.js docs, Upgrading to version 16 (Async Request APIs, breaking change)","url":"https://nextjs.org/docs/app/guides/upgrading/version-16"}}, impl: m[143].default, project: false },
{ rule: {"id":"next/image-fill-sizes","title":"A next/image with fill (or sized by CSS) sets sizes, so the browser does not download a viewport-wide file for a small slot.","severity":"moderate","applies":["jsx"],"stack":["next"],"requires":[],"fix":"Describe the rendered width per breakpoint, matching your CSS: `sizes=\"(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw\"`. Use `sizes=\"100vw\"` only for images that really span the viewport. Give the parent `position: relative` (or `fixed`/`absolute`) and a size.","source":{"title":"Next.js docs, Image component (sizes)","url":"https://nextjs.org/docs/app/api-reference/components/image"}}, impl: m[144].default, project: false },
{ rule: {"id":"next/no-async-client-component","title":"A Client Component is never an async function; fetch in a Server Component parent or read a promise with use().","severity":"serious","applies":["jsx"],"stack":["next"],"requires":[],"fix":"Do the `await` in a Server Component and pass the result down as props, or start the request on the server, pass the promise, and read it in the client component with `use(promise)` inside `\u003cSuspense>`. For data that must load in the browser, use a data library (TanStack Query, SWR) or an effect with cleanup.","source":{"title":"Next.js docs, No async Client Component","url":"https://nextjs.org/docs/messages/no-async-client-component"}}, impl: m[145].default, project: false },
{ rule: {"id":"next/public-env-secret","title":"Never give a secret the NEXT_PUBLIC_ prefix; those values are copied into the JavaScript every visitor downloads.","severity":"serious","applies":["jsx"],"stack":["next"],"requires":[],"fix":"Drop the prefix and read the value only on the server: in a Server Component, a Route Handler or a Server Action, in a module that starts with `import 'server-only'`. Rotate the key if a build with the public name was ever deployed. Keys that are public by design (a publishable or anon key, an analytics id) may keep the prefix.","source":{"title":"Next.js docs, Environment variables (bundling environment variables for the browser)","url":"https://nextjs.org/docs/app/guides/environment-variables"}}, impl: m[146].default, project: false },
{ rule: {"id":"next/redirect-outside-try","title":"Call redirect(), notFound() and their kin outside try blocks; they work by throwing, and a catch swallows them.","severity":"serious","applies":["jsx"],"stack":["next"],"requires":[],"fix":"Do the risky work inside `try`, keep the result in a variable, and call `redirect()` after the `try`/`catch`. If the call must stay inside, call `unstable_rethrow(error)` first in the `catch`, or rethrow what you do not handle.","source":{"title":"Next.js docs, redirect (behavior)","url":"https://nextjs.org/docs/app/api-reference/functions/redirect"}}, impl: m[147].default, project: false },
{ rule: {"id":"next/use-client-at-leaves","title":"Keep App Router pages and layouts Server Components; put 'use client' on the small interactive component they render.","severity":"moderate","applies":["jsx"],"stack":["next"],"requires":[],"fix":"Remove `'use client'` from the page or layout. Move the state, effects and handlers into a component of their own (`SearchBox`, `AddToCartButton`) that starts with `'use client'`, and render it from the server page, passing data as serializable props. Server Components passed as `children` to a client component stay on the server.","source":{"title":"Next.js docs, Server and Client Components (reducing JS bundle size)","url":"https://nextjs.org/docs/app/getting-started/server-and-client-components"}}, impl: m[148].default, project: false },
{ rule: {"id":"next/use-next-font","title":"Load web fonts with next/font (google or local), not a link or @import to the Google Fonts stylesheet.","severity":"moderate","applies":["jsx","css","scss"],"stack":["next"],"requires":[],"fix":"`import { Inter } from 'next/font/google'`, call it once at module level (`const inter = Inter({ subsets: ['latin'], display: 'swap' })`) in the root layout or a shared `fonts.ts`, and apply `inter.className` or its `variable` on `\u003chtml>`. For your own files, `next/font/local` with `src: './fonts/brand.woff2'`. Remove the `\u003clink>` tags and the `@import`.","source":{"title":"Next.js docs, Font module (next/font)","url":"https://nextjs.org/docs/app/api-reference/components/font"}}, impl: m[149].default, project: false },
{ rule: {"id":"next/use-next-image","title":"In a Next.js app, render images with next/image instead of a plain img element (a picture element with its own sources is fine).","severity":"moderate","applies":["jsx"],"stack":["next"],"requires":[],"fix":"`import Image from 'next/image'` and pass `src`, `alt`, and `width`/`height` (or a static import, which gives them for free; or `fill` with `sizes`). Remote images need a matching `images.remotePatterns` entry in `next.config`. Keep a plain `\u003cimg>` inside a `\u003cpicture>` with your own `\u003csource>` elements, in `opengraph-image`/`icon` files rendered by `ImageResponse`, or mark the line with `fs-ignore next/use-next-image` and a reason.","source":{"title":"Next.js docs, No img element (ESLint message and ways to fix)","url":"https://nextjs.org/docs/messages/no-img-element"}}, impl: m[150].default, project: false },
{ rule: {"id":"nuxt/async-data-key","title":"A composable that wraps useAsyncData passes an explicit, unique key built from its inputs.","severity":"moderate","applies":["vue","jsx"],"stack":["nuxt"],"requires":[],"fix":"Pass the key first and make it depend on the inputs: `useAsyncData(() => `product-${id.value}`, () => $fetch(`/api/products/${id.value}`))`, or a string key when the composable has no inputs. Keep options (`transform`, `pick`, `default`) the same for every call that shares a key.","source":{"title":"Nuxt docs, Data Fetching (keys; always create your own key in a custom composable)","url":"https://nuxt.com/docs/4.x/getting-started/data-fetching"}}, impl: m[152].default, project: false },
{ rule: {"id":"nuxt/fetch-composable-in-handler","title":"Call useFetch and useAsyncData only in setup, plugins or composables; in event handlers use $fetch.","severity":"moderate","applies":["vue","jsx"],"stack":["nuxt"],"requires":[],"fix":"Use `$fetch` in event handlers (`await $fetch('/api/orders', { method: 'POST', body })`), then update your state or call `refresh()` of a `useFetch` declared in setup. Wrapping `useFetch` in your own `use...` composable is fine, as long as that composable is called from setup.","source":{"title":"Nuxt docs, Data Fetching (useFetch is meant for setup; $fetch for event-based requests)","url":"https://nuxt.com/docs/4.x/getting-started/data-fetching"}}, impl: m[153].default, project: false },
{ rule: {"id":"nuxt/no-bare-fetch-in-setup","title":"Load a page's initial data with useFetch or useAsyncData, not a bare $fetch at the top of script setup.","severity":"moderate","applies":["vue"],"stack":["nuxt"],"requires":[],"fix":"Wrap the initial load: `const { data, status, error } = await useFetch('/api/products')`, or `useAsyncData('products', () => $fetch('/api/products'))` for custom logic. The server's result travels in the page payload and the browser reuses it. Keep `$fetch` for requests that a user action starts.","source":{"title":"Nuxt docs, Data Fetching (the need for useFetch and useAsyncData)","url":"https://nuxt.com/docs/4.x/getting-started/data-fetching"}}, impl: m[154].default, project: false },
{ rule: {"id":"nuxt/no-browser-api-in-setup","title":"Never touch window, document, localStorage or navigator at the top of script setup; it also runs on the server.","severity":"serious","applies":["vue"],"stack":["nuxt"],"requires":[],"fix":"Read browser state after mounting (`onMounted(() => { theme.value = localStorage.getItem('theme') })`), guard with `if (import.meta.client)`, use a cookie that both sides can read (`useCookie('theme')`), or render the part only in the browser (`\u003cClientOnly>` or a `*.client.vue` component).","source":{"title":"Nuxt docs, Hydration best practices (browser-only APIs in server context)","url":"https://nuxt.com/docs/4.x/guide/best-practices/hydration"}}, impl: m[155].default, project: false },
{ rule: {"id":"nuxt/no-module-scope-state","title":"Never create ref() or reactive() state at module scope in a Nuxt app; use useState or a Pinia store.","severity":"serious","applies":["vue","jsx"],"stack":["nuxt"],"requires":[],"fix":"Create state inside a function that runs per request: `export const useUser = () => useState('user', () => null)`, or a Pinia store (`defineStore`), which Nuxt creates per request. A plain `\u003cscript>` block of a `.vue` file is module scope too; `\u003cscript setup>` is per component. Client-only files (`*.client.ts` plugins) may keep module state.","source":{"title":"Nuxt docs, State Management (never define const state = ref() outside setup)","url":"https://nuxt.com/docs/4.x/getting-started/state-management"}}, impl: m[156].default, project: false },
{ rule: {"id":"nuxt/public-runtime-config","title":"Secrets live in the top level of runtimeConfig, never under runtimeConfig.public, which every page sends to the browser.","severity":"serious","applies":["project"],"stack":["nuxt"],"requires":[],"fix":"Move the value to the top level of `runtimeConfig` (server-only) and read it in `server/` routes with `useRuntimeConfig(event)`. Call third-party APIs that need it from a server route, not from the browser. Keep in `public` only values meant to be public: the API base URL, a site key, a publishable key.","source":{"title":"Nuxt docs, Runtime Config (exposing values; public keys reach the client)","url":"https://nuxt.com/docs/4.x/guide/going-further/runtime-config"}}, impl: m[157].default, project: true },
{ rule: {"id":"nuxt/route-announcer","title":"The app renders NuxtRouteAnnouncer (in app.vue or a layout) so client-side page changes are announced.","severity":"moderate","applies":["project"],"stack":["nuxt"],"requires":[],"fix":"Render `\u003cNuxtRouteAnnouncer />` once, in `app.vue` or in every layout. It announces the new page's title in a polite live region, so give each page a distinct title with `useHead` or `useSeoMeta`. Move focus to the main heading or `\u003cmain>` as well when the design allows.","source":{"title":"Nuxt docs, NuxtRouteAnnouncer","url":"https://nuxt.com/docs/4.x/api/components/nuxt-route-announcer"}}, impl: m[158].default, project: true },
{ rule: {"id":"nuxt/runtime-config-not-process-env","title":"App code reads configuration with useRuntimeConfig() and tests the side with import.meta.client, not process.env or process.client.","severity":"moderate","applies":["vue","jsx"],"stack":["nuxt"],"requires":[],"fix":"Declare the value in `nuxt.config` under `runtimeConfig` (`public` only when the browser needs it) and read it with `useRuntimeConfig()`: `useRuntimeConfig().public.apiBase`. Set it in production with `NUXT_PUBLIC_API_BASE`. Test the side with `import.meta.client`, `import.meta.server` and `import.meta.dev`.","source":{"title":"Nuxt docs, Runtime Config","url":"https://nuxt.com/docs/4.x/guide/going-further/runtime-config"}}, impl: m[159].default, project: false },
{ rule: {"id":"perf/bfcache-no-unload","title":"No code listens to the unload event; use pagehide or visibilitychange so the page can use the back/forward cache.","severity":"moderate","applies":["html","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Move the work to `pagehide` (fires on every navigation away, cache or not) or to `visibilitychange` when `document.visibilityState === 'hidden'` (the last reliable moment on mobile). Send analytics with `navigator.sendBeacon` or `fetch(…, { keepalive: true })`. Check third-party scripts too: DevTools > Application > Back/forward cache lists what blocks it.","source":{"title":"web.dev, Back/forward cache (never use the unload event)","url":"https://web.dev/articles/bfcache"}}, impl: m[160].default, project: false },
{ rule: {"id":"perf/css-no-import","title":"Shipped CSS does not chain stylesheets with @import; link them in the HTML or combine them in a build.","severity":"moderate","applies":["css","html"],"stack":["html"],"requires":[],"fix":"List each stylesheet with `\u003clink rel=\"stylesheet\">` in `\u003chead>` so they download in parallel, or let a build tool inline the imports into one file. Cascade layers work with links too: `@layer reset, components;` in the first file, then `@layer components { … }` in the others.","source":{"title":"Chrome for Developers, Network dependency tree insight","url":"https://developer.chrome.com/docs/performance/insights/network-dependency-tree"}}, impl: m[161].default, project: false },
{ rule: {"id":"perf/font-display","title":"Every @font-face and Google Fonts URL sets font-display (swap or optional) so text is visible while the font loads.","severity":"minor","applies":["css","scss","less","html","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Add `font-display: swap` to show fallback text at once, or `font-display: optional` when you would rather keep the fallback than shift the layout. Pick a fallback with similar metrics, or adjust it with `size-adjust`. For Google Fonts, add `&display=swap` to the stylesheet URL.","source":{"title":"MDN, the font-display descriptor","url":"https://developer.mozilla.org/en-US/docs/Web/CSS/@font-face/font-display"}}, impl: m[162].default, project: false },
{ rule: {"id":"perf/font-preconnect","title":"Fonts are self-hosted, or the font CDN's file origin (fonts.gstatic.com) is preconnected with crossorigin.","severity":"minor","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Prefer self-hosting the fonts from your own origin (`next/font` and `@nuxt/fonts` do it at build time). If you keep the CDN, add `\u003clink rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin>` before the stylesheet and `&display=swap` to its URL.","source":{"title":"web.dev, Best practices for fonts (preconnect and self-hosting)","url":"https://web.dev/articles/font-best-practices"}}, impl: m[163].default, project: false },
{ rule: {"id":"perf/font-preload-crossorigin","title":"A font preload has crossorigin (and type font/woff2); without it the preload is wasted and the font is fetched twice.","severity":"moderate","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Add `crossorigin` (anonymous) and `type=\"font/woff2\"`: `\u003clink rel=\"preload\" href=\"/fonts/brand.woff2\" as=\"font\" type=\"font/woff2\" crossorigin>`. Preload only the one or two fonts used in the first view; frameworks such as `next/font` and `@nuxt/fonts` write the tag for you.","source":{"title":"MDN, rel=preload (CORS-enabled fetches)","url":"https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel/preload"}}, impl: m[164].default, project: false },
{ rule: {"id":"perf/font-woff2","title":"Web fonts are served as WOFF2; TTF, OTF, EOT and plain WOFF files are dead weight for current browsers.","severity":"moderate","applies":["css","scss","less","html","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Convert the font to WOFF2 (check that its licence allows web use and conversion) and list only `url(\"font.woff2\") format(\"woff2\")` in `src`. Subset it to the characters you use while you are at it.","source":{"title":"web.dev, Best practices for fonts (font compression)","url":"https://web.dev/articles/font-best-practices"}}, impl: m[165].default, project: false },
{ rule: {"id":"perf/gif-to-video","title":"Animations longer than a small icon are shipped as a muted, looping MP4 or WebM video, not as a GIF over 100 KiB.","severity":"moderate","applies":["project"],"stack":[],"requires":[],"fix":"Convert the GIF (for example with ffmpeg) and embed it as `\u003cvideo autoplay muted loop playsinline width height>` with an MP4 and a WebM source. Respect reduced motion: do not autoplay when `prefers-reduced-motion: reduce`, and give a pause control when it plays longer than five seconds.","source":{"title":"Chrome for Developers, Image delivery insight","url":"https://developer.chrome.com/docs/performance/insights/image-delivery"}}, impl: m[166].default, project: true },
{ rule: {"id":"perf/iframe-lazy","title":"Embedded videos and maps load lazily.","severity":"minor","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Add `loading=\"lazy\"`. For a video, better still, show a poster image with a play button and create the iframe on click.","source":{"title":"web.dev, It's time to lazy-load offscreen iframes","url":"https://web.dev/articles/iframe-lazy-loading"}}, impl: m[167].default, project: false },
{ rule: {"id":"perf/img-dimensions","title":"Every img has width and height attributes (or a CSS aspect ratio) so the browser reserves its space.","severity":"moderate","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Write the image's intrinsic size: `\u003cimg src=\"hero.jpg\" width=\"1200\" height=\"600\" alt=\"…\">`, and let CSS scale it with `max-width: 100%; height: auto;`. The browser derives the aspect ratio from the two attributes. Framework image components (`next/image`, `@nuxt/image`, `astro:assets`) do this when you pass the size.","source":{"title":"web.dev, Optimize Cumulative Layout Shift (images without dimensions)","url":"https://web.dev/articles/optimize-cls"}}, impl: m[168].default, project: false },
{ rule: {"id":"perf/inp-not-fid","title":"Responsiveness is measured with INP (onINP); First Input Delay is retired and web-vitals 5 no longer exports onFID.","severity":"moderate","applies":["jsx","html","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Import `onINP` (with `onLCP` and `onCLS`) from `web-vitals`, and aim for 200 ms or less at the 75th percentile. The attribution build (`web-vitals/attribution`) names the element and the slow part of the interaction.","source":{"title":"web.dev, Interaction to Next Paint becomes a Core Web Vital","url":"https://web.dev/blog/inp-cwv-march-12"}}, impl: m[169].default, project: false },
{ rule: {"id":"perf/large-image","title":"An image file in the source stays under the image budget (250 KB by default); larger ones are resized or re-encoded.","severity":"moderate","applies":["project"],"stack":[],"requires":[],"fix":"Resize the image to the largest size it is displayed at (and provide smaller ones with `srcset`), and encode it as AVIF or WebP at a sensible quality. Framework image components and build plugins can do both at build time.","source":{"title":"web.dev, Choose the right image format","url":"https://web.dev/articles/choose-the-right-image-format"}}, impl: m[170].default, project: true },
{ rule: {"id":"perf/lcp-image-not-lazy","title":"The image most likely to be the Largest Contentful Paint (hero, high priority) is never loading=\"lazy\".","severity":"moderate","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Remove `loading=\"lazy\"` from the hero or first large image and add `fetchpriority=\"high\"` (one or two images per page at most). Keep `loading=\"lazy\"` for images further down. In frameworks: Next.js `\u003cImage preload>` or `fetchPriority=\"high\"` (`priority` is deprecated in Next.js 16), Angular `ngSrc` with `priority`, Nuxt `\u003cNuxtImg preload>`.","source":{"title":"web.dev, Optimize Largest Contentful Paint","url":"https://web.dev/articles/optimize-lcp"}}, impl: m[171].default, project: false },
{ rule: {"id":"perf/lcp-image-priority","title":"The image that is likely the LCP element loads eagerly with fetchpriority high; it is never lazy-loaded.","severity":"serious","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Remove `loading=\"lazy\"` from the hero and the first images in view, and give the one LCP image `fetchpriority=\"high\"` (Next.js 16: `\u003cImage fetchPriority=\"high\">` or `loading=\"eager\"`, since `next/image` is lazy by default and `priority` is deprecated in favour of `preload`; Angular `\u003cimg ngSrc priority>`, Nuxt `\u003cNuxtImg :preload=\"{ fetchPriority: 'high' }\">`). Keep `loading=\"lazy\"` for images further down. Confirm which element is the LCP with `audit --url` or the DevTools Performance panel.","source":{"title":"web.dev, Optimize Largest Contentful Paint","url":"https://web.dev/articles/optimize-lcp"}}, impl: m[172].default, project: false },
{ rule: {"id":"perf/no-whole-library-import","title":"Client code does not import all of lodash or moment; use lodash-es, per-method imports, Intl or the platform.","severity":"moderate","applies":["jsx","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Import from `lodash-es` (tree-shakable) or a single-method path (`lodash/debounce`), or replace the call with the platform (`structuredClone`, `Array.prototype.flat`, `Object.groupBy`). Replace Moment with `Intl.DateTimeFormat` and `Intl.RelativeTimeFormat`, or a small modular date library.","source":{"title":"web.dev, Reduce JavaScript payloads with tree shaking","url":"https://web.dev/articles/reduce-javascript-payloads-with-tree-shaking"}}, impl: m[173].default, project: false },
{ rule: {"id":"perf/preload-as","title":"A preload link names what it loads with a valid as value.","severity":"moderate","applies":["html","astro","vue","svelte","jsx","angular"],"stack":[],"requires":[],"fix":"Add the right value: `font`, `image`, `script`, `style` or `fetch`. For JavaScript modules use `rel=\"modulepreload\"`. Remove preloads of files the browser finds in the HTML anyway.","source":{"title":"WHATWG HTML, link type preload","url":"https://html.spec.whatwg.org/multipage/links.html#link-type-preload"}}, impl: m[174].default, project: false },
{ rule: {"id":"perf/render-blocking-script","title":"A script in the head loads with defer, async or type=\"module\", never as a plain blocking script.","severity":"moderate","applies":["html"],"stack":[],"requires":[],"fix":"Add `defer` (runs in order after parsing; the usual choice) or `async` (runs as soon as it arrives; for independent scripts such as analytics), or load it as `type=\"module\"`, which defers by default.","source":{"title":"MDN, the script element (defer and async)","url":"https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script"}}, impl: m[175].default, project: false },
{ rule: {"id":"perf/speculation-rules-unsafe-url","title":"Speculation rules leave out links that change something when they are fetched, such as sign out or add to cart.","severity":"serious","applies":["project"],"stack":[],"requires":[],"fix":"Exclude them in the rule: `\"and\": [{ \"href_matches\": \"/*\" }, { \"not\": { \"href_matches\": \"/logout\" } }]`. Better still, make every action that changes something a `POST` from a button in a form, and keep links for pages.","source":{"title":"MDN, Speculation Rules API (unsafe speculative loading conditions)","url":"https://developer.mozilla.org/en-US/docs/Web/API/Speculation_Rules_API#unsafe_speculative_loading_conditions"}}, impl: m[177].default, project: true },
{ rule: {"id":"perf/speculation-rules-valid","title":"A speculationrules script holds valid JSON, each rule names its URLs or a where condition, and eagerness is a real value.","severity":"moderate","applies":["html","vue","svelte","astro","angular"],"stack":[],"requires":[],"fix":"Keep it to strict JSON: `prefetch` and `prerender` are lists of rules, each with `urls` or `where`, and `eagerness` is `immediate`, `eager`, `moderate` or `conservative`. The element takes no `src`; rules in a file are named by the `Speculation-Rules` response header. Browsers without the feature ignore the script.","source":{"title":"MDN, script type=\"speculationrules\"","url":"https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script/type/speculationrules"}}, impl: m[178].default, project: false },
{ rule: {"id":"perf/srcset-sizes","title":"A srcset with width descriptors (400w, 800w) comes with a sizes attribute that matches the image's displayed width.","severity":"moderate","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Add `sizes` describing the rendered width at each layout: `sizes=\"(width >= 60rem) 33vw, 100vw\"`. Use `x` descriptors only for fixed-size images such as logos and icons. Framework image components take `sizes` as a prop (`next/image`, `NuxtImg`, `NgOptimizedImage`).","source":{"title":"HTML Standard, srcset and sizes attributes","url":"https://html.spec.whatwg.org/multipage/images.html#srcset-attributes"}}, impl: m[179].default, project: false },
{ rule: {"id":"perf/third-party-async","title":"Third-party scripts load with async or defer (or a framework strategy such as lazyOnload), never as parser-blocking tags.","severity":"moderate","applies":["html","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Add `async` to independent tags (analytics, chat), `defer` when order matters, or load the script after an interaction. In frameworks use the loader: Next.js `\u003cScript strategy=\"afterInteractive\">` or `\"lazyOnload\"`, Nuxt `useScript`, Astro `\u003cscript>` processing. Ask whether the third party is needed on this page at all.","source":{"title":"web.dev, Efficiently load third-party JavaScript","url":"https://web.dev/articles/efficiently-load-third-party-javascript"}}, impl: m[180].default, project: false },
{ rule: {"id":"qwik/dollar-handlers","title":"Event handlers of Qwik elements end in a dollar sign, as in onClick$.","severity":"serious","applies":["jsx"],"stack":["qwik"],"requires":[],"fix":"Rename the attribute to `onClick$`, `onInput$`, `onSubmit$`. To cancel the default action add `preventdefault:submit`, because the handler itself arrives too late for that.","source":{"title":"Qwik, Events","url":"https://qwik.dev/docs/core/events/"}}, impl: m[181].default, project: false },
{ rule: {"id":"qwik/visible-task","title":"useVisibleTask$ is the last resort, with a comment that says why.","severity":"minor","applies":["jsx"],"stack":["qwik"],"requires":[],"fix":"Fetch in `routeLoader$`, derive with `useComputed$`, react to people with `on…$` handlers or `useOnDocument`, and set up state in `useTask$`, which runs on the server. Keep a visible task for a browser-only library, and say so in a comment.","source":{"title":"Qwik, Tasks, useVisibleTask$","url":"https://qwik.dev/docs/core/tasks/"}}, impl: m[182].default, project: false },
{ rule: {"id":"react/no-array-index-key","title":"A list item's key comes from the data (an id), not from the array index.","severity":"moderate","applies":["jsx"],"stack":["react","next","preact"],"requires":[],"fix":"Use a stable id from the data: `key={todo.id}`. If the data has none, create ids when the data is created (`crypto.randomUUID()`), not during render. The index is acceptable only for a static list that never reorders and holds no state.","source":{"title":"React docs, Rendering lists (rules of keys)","url":"https://react.dev/learn/rendering-lists#rules-of-keys"}}, impl: m[183].default, project: false },
{ rule: {"id":"responsive/dynamic-viewport-units","title":"A full-height layout uses 100dvh (or svh) instead of 100vh, which is taller than the visible area on mobile.","severity":"minor","applies":["css","scss","less","html","vue","svelte","astro","jsx","angular"],"stack":[],"requires":[],"fix":"Use `min-height: 100dvh` (follows the visible area) or `100svh` (the smallest, stable value). Keep a `100vh` line before it only if you support browsers without the new units. With Tailwind, use `min-h-dvh` or `min-h-svh` instead of `min-h-screen`.","source":{"title":"web.dev, The large, small, and dynamic viewport units","url":"https://web.dev/blog/viewport-units"}}, impl: m[184].default, project: false },
{ rule: {"id":"responsive/input-zoom","title":"Text fields use a font size of at least 16px, so iOS Safari does not zoom the page on focus.","severity":"moderate","applies":["css","scss","less","html","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Set fields to `font-size: 1rem` or more (`max(1rem, 1em)` in a compact layout). If the desktop design wants smaller text, apply it only with `@media (pointer: fine)`.","source":{"title":"WebKit, WKWebViewIOS.mm (the font size below which a focused field zooms)","url":"https://github.com/WebKit/WebKit/blob/main/Source/WebKit/UIProcess/API/ios/WKWebViewIOS.mm"}}, impl: m[185].default, project: false },
{ rule: {"id":"responsive/no-fixed-wide-width","title":"No layout box gets a fixed width wider than 320 CSS px; cap it with max-width or min(100%, …) so the page reflows on narrow screens.","severity":"serious","applies":["css","scss","less","html","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Use `max-width` for the limit and let the box shrink: `max-width: 60rem; margin-inline: auto`, or `width: min(100%, 40rem)`. Put a wide fixed size inside a `@media (min-width: …)` or `@container` query where there is room. Data tables and code blocks scroll inside their own wrapper.","source":{"title":"WCAG 2.2, Understanding SC 1.4.10 Reflow","url":"https://www.w3.org/WAI/WCAG22/Understanding/reflow.html"}}, impl: m[186].default, project: false },
{ rule: {"id":"responsive/no-hover-only","title":"Nothing is revealed on hover alone; content and controls shown on hover also show on keyboard focus and are reachable on touch.","severity":"serious","applies":["css","scss","less","html","vue","svelte","astro","jsx","angular"],"stack":[],"requires":[],"fix":"Reveal the same content on `:focus-within` of the container (or `:focus-visible` of the trigger), and on touch show it by default or behind a button. With Tailwind, pair `group-hover:` with `group-focus-within:`. A menu that opens on hover also needs a button that opens it, and content that appears must stay until dismissed (Escape).","source":{"title":"web.dev, Learn Responsive Design, Interaction","url":"https://web.dev/learn/design/interaction"}}, impl: m[187].default, project: false },
{ rule: {"id":"responsive/no-viewport-font-size","title":"Text is never sized with viewport units alone (font-size 5vw); fluid type mixes in rem, as in clamp(1rem, 0.9rem + 1vw, 1.5rem).","severity":"serious","applies":["css","scss","less","html","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Mix a `rem` part into the formula and bound it with `rem`: `font-size: clamp(1.75rem, 1.2rem + 2vw, 3rem)`. Keep the maximum no more than about 2.5 times the minimum so zoom can still double the text. Check at 200% zoom.","source":{"title":"WCAG 2.2, Failure F94 (incorrect use of viewport units to resize text)","url":"https://www.w3.org/WAI/WCAG22/Techniques/failures/F94"}}, impl: m[188].default, project: false },
{ rule: {"id":"responsive/safe-area","title":"A page that asks for viewport-fit=cover keeps its content inside the safe area with env().","severity":"moderate","applies":["project"],"stack":[],"requires":[],"fix":"Add the insets where content touches an edge: `padding-block-end: max(1rem, env(safe-area-inset-bottom))` on a bottom bar, the left and right insets on the page. Or remove `viewport-fit=cover`.","source":{"title":"WebKit, Designing Websites for iPhone X","url":"https://webkit.org/blog/7929/designing-websites-for-iphone-x/"}}, impl: m[189].default, project: true },
{ rule: {"id":"responsive/viewport-meta","title":"Every HTML document has \u003cmeta name=\"viewport\" content=\"width=device-width, initial-scale=1\">.","severity":"serious","applies":["html","astro"],"stack":[],"requires":[],"fix":"Put `\u003cmeta name=\"viewport\" content=\"width=device-width, initial-scale=1\">` in the head of every document. Next.js and Nuxt add it for you; plain HTML, Astro layouts and SvelteKit's `app.html` need it written.","source":{"title":"MDN, the viewport meta tag","url":"https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name/viewport"}}, impl: m[190].default, project: false },
{ rule: {"id":"sass/math-div","title":"Divide with math.div() in Sass; a slash between Sass values is becoming a list separator, as it is in CSS.","severity":"minor","applies":["scss","vue","svelte","astro"],"stack":["sass"],"requires":[],"fix":"`@use 'sass:math';` and write `math.div($gutter, 2)`; inside `calc()` the slash is CSS and stays. Where you really want a slash in the output, use `list.slash($a, $b)` or interpolation. `sass-migrator division src/**/*.scss` rewrites a whole code base.","source":{"title":"Sass docs, Breaking change - slash as division","url":"https://sass-lang.com/documentation/breaking-changes/slash-div/"}}, impl: m[192].default, project: false },
{ rule: {"id":"sass/no-extend-class","title":"Extend only placeholder selectors (%name), or use a mixin; @extend of a real class copies selectors everywhere it appears.","severity":"minor","applies":["scss","vue","svelte","astro"],"stack":["sass"],"requires":[],"fix":"Put the shared declarations in a placeholder (`%button-base`) and extend that, or write a mixin (`@include button-base`) when the relationship is only \"these look alike\". In a component framework, reuse the component instead of the selector.","source":{"title":"Sass docs, @extend (placeholder selectors, extends or mixins)","url":"https://sass-lang.com/documentation/at-rules/extend/"}}, impl: m[193].default, project: false },
{ rule: {"id":"sass/no-global-builtins","title":"Call Sass built-in functions through their module (map.get, math.div, string.index) after @use \"sass:...\", not as globals.","severity":"minor","applies":["scss","vue","svelte","astro"],"stack":["sass"],"requires":[],"fix":"Load the module once at the top of the file and call the namespaced function: `@use 'sass:map';` then `map.get($theme, primary)`; `sass:math` for `math.div`, `math.percentage`, `math.unit`; `sass:list`, `sass:string`, `sass:meta`, `sass:selector` for the rest. `sass-migrator module --built-in-only src/main.scss` rewrites the calls without touching `@import`.","source":{"title":"Sass docs, Breaking change - @import and global built-in functions","url":"https://sass-lang.com/documentation/breaking-changes/import/"}}, impl: m[194].default, project: false },
{ rule: {"id":"sass/no-import","title":"Load Sass files with @use and @forward, not @import, which is deprecated and will be removed in Dart Sass 3.","severity":"moderate","applies":["scss","vue","svelte","astro"],"stack":["sass"],"requires":[],"fix":"Use `@use 'tokens';` and refer to members by namespace (`tokens.$space-4`, `tokens.rem(24)`); re-export a folder's partials from an index file with `@forward`. Configure a library with `@use 'lib' with ($primary: #0a7)` instead of setting variables before importing it. `sass-migrator module --migrate-deps src/main.scss` does most of the work. Plain CSS imports (`url(...)`, a `.css` file, an `http(s)://` URL or one with a media query) are not affected.","source":{"title":"Sass docs, Breaking change - @import and global built-in functions","url":"https://sass-lang.com/documentation/breaking-changes/import/"}}, impl: m[195].default, project: false },
{ rule: {"id":"sass/no-legacy-color-functions","title":"Adjust colours with color.scale or color.adjust (and read channels with color.channel), not darken, lighten, fade-out and the like.","severity":"minor","applies":["scss","vue","svelte","astro"],"stack":["sass"],"requires":[],"fix":"`@use 'sass:color';` then `color.scale($brand, $lightness: -20%)` for a relative change (or `color.adjust` for an absolute one), with `$space: oklch` for perceptually even steps, and `color.channel($c, 'lightness', $space: hsl)` to read a channel. For colours that change at run time (themes, dark mode), use CSS `color-mix(in oklch, var(--brand) 80%, black)` instead.","source":{"title":"Sass docs, Breaking change - color functions","url":"https://sass-lang.com/documentation/breaking-changes/color-functions/"}}, impl: m[196].default, project: false },
{ rule: {"id":"sass/no-node-sass","title":"Compile Sass with Dart Sass (the sass or sass-embedded package), never node-sass, which is deprecated LibSass.","severity":"moderate","applies":["project"],"stack":["sass"],"requires":[],"fix":"Replace it with `sass` (or `sass-embedded`, which is faster on large projects) and point the bundler at it; Vite, webpack's `sass-loader` and the framework CLIs pick it up by name. Then fix the deprecation warnings Dart Sass prints, starting with `@import` (sass/no-import).","source":{"title":"Sass blog, LibSass is deprecated","url":"https://sass-lang.com/blog/libsass-is-deprecated/"}}, impl: m[198].default, project: true },
{ rule: {"id":"sass/rem-helper","title":"Sizes are converted with the project's px-to-rem function, never by dividing by a hard-coded base by hand.","severity":"minor","applies":["scss","vue","svelte","astro"],"stack":["sass"],"requires":["rem-function"],"fix":"Call the project's helper with the design value in pixels: `rem-calc(16px)` (the helper is `rem-calc`, defined in `the project's Sass functions`). The rule runs only when the profile records the helper (`profile.helpers[\"rem-function\"]`) and no build step converts px for you; raw `px` sizes are reported by `css/rem-helper`, this rule reports conversions written by hand.","source":{"title":"Foundation for Sites 6.9.0, scss/util/_unit.scss (the rem-calc function)","url":"https://github.com/foundation/foundation-sites/blob/v6.9.0/scss/util/_unit.scss"}}, impl: m[199].default, project: false },
{ rule: {"id":"security/csp-meta-ignored","title":"frame-ancestors, report-uri, sandbox and X-Frame-Options are sent as HTTP headers; in a meta tag they do nothing.","severity":"moderate","applies":["html","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Send `Content-Security-Policy` (with `frame-ancestors 'none'` or `'self'`) and, for old browsers, `X-Frame-Options: DENY` as response headers from the server or the host's headers file. A meta CSP is fine for the directives it supports (`script-src`, `default-src`, `object-src`, `base-uri`), placed early in `\u003chead>`.","source":{"title":"MDN, Content-Security-Policy frame-ancestors (not supported in meta)","url":"https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors"}}, impl: m[200].default, project: false },
{ rule: {"id":"security/no-eval","title":"Front-end code never runs strings as code - no eval, new Function or string arguments to setTimeout and setInterval.","severity":"serious","applies":["html","jsx","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Parse data with `JSON.parse`, look functions up in an object (`handlers[name]()`), and pass functions to timers (`setTimeout(() => refresh(), 1000)`). Keep `'unsafe-eval'` out of the CSP.","source":{"title":"MDN, eval() (never use eval)","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/eval"}}, impl: m[201].default, project: false },
{ rule: {"id":"security/no-secrets-in-client-env","title":"Secrets never use a client-exposed environment prefix (NEXT_PUBLIC_, VITE_, PUBLIC_, NUXT_PUBLIC_); they stay on the server.","severity":"critical","applies":["html","jsx","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Rename the variable without the public prefix and use it only in server code (API routes, server actions, `+server.js`, server-only modules), then call that server code from the browser. Rotate any secret that was ever shipped. Keep only keys meant to be public (a publishable payment key, an analytics id) under the public prefix.","source":{"title":"Next.js, Environment variables (bundling for the browser)","url":"https://nextjs.org/docs/app/guides/environment-variables"}}, impl: m[202].default, project: false },
{ rule: {"id":"security/postmessage-origin","title":"postMessage names an exact target origin, and every window message listener checks event.origin against an allowlist.","severity":"serious","applies":["html","jsx","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Send with the exact origin (`'https://widget.example.com'`). In every `message` listener on `window`, return early unless `event.origin` is in an allowlist (and `event.source` is the expected frame), then validate `event.data` before using it. Never pass message data to an HTML sink or `eval`.","source":{"title":"MDN, Window postMessage() (security concerns)","url":"https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage"}}, impl: m[203].default, project: false },
{ rule: {"id":"security/raw-html-sink","title":"Never pass user or remote data to a raw HTML sink (innerHTML, dangerouslySetInnerHTML, v-html, {@html}) without sanitizing it.","severity":"serious","applies":["html","jsx","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Render data as text (`{value}`, `{{ value }}`, `textContent`). When the content must be HTML (CMS rich text, Markdown output), sanitize it on the way in with DOMPurify (`DOMPurify.sanitize(html)`) and do not modify it afterwards; better, sanitize on the server too. In Angular keep `[innerHTML]` (it sanitizes) and treat every `bypassSecurityTrust*` call as a security review item.","source":{"title":"MDN, Cross-site scripting (XSS)","url":"https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/XSS"}}, impl: m[204].default, project: false },
{ rule: {"id":"security/sri-cdn","title":"Versioned files from a public CDN carry Subresource Integrity (integrity plus crossorigin), or are self-hosted.","severity":"moderate","applies":["html","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Add `integrity=\"sha384-…\"` (the hash the CDN or `openssl dgst -sha384 -binary file | openssl base64 -A` gives) and `crossorigin=\"anonymous\"`. Better: install the package and let the build bundle it, so it is served from your origin. URLs without a fixed version (tag managers, `latest`) cannot use SRI; keep them to a minimum.","source":{"title":"MDN, Subresource Integrity","url":"https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Subresource_Integrity"}}, impl: m[205].default, project: false },
{ rule: {"id":"security/window-open-noopener","title":"window.open for another site passes \"noopener\" (and \"noreferrer\" when needed) so the new page cannot control yours.","severity":"minor","applies":["html","jsx","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Pass the features string: `window.open(url, '_blank', 'noopener,noreferrer')`. Keep the opener only for your own popups that must talk back (an OAuth popup), and then check `event.origin` on the messages (security/postmessage-origin).","source":{"title":"MDN, Window open() (windowFeatures, noopener)","url":"https://developer.mozilla.org/en-US/docs/Web/API/Window/open"}}, impl: m[206].default, project: false },
{ rule: {"id":"seo/canonical-valid","title":"A page has at most one rel=\"canonical\", in the head, with an absolute URL of an indexable page and no fragment.","severity":"moderate","applies":["html","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Emit one `\u003clink rel=\"canonical\" href=\"https://example.com/path\">` per page from the layout, built from the site's configured origin and the clean path (no tracking parameters, no `#`). Point it at a page that returns 200 and is not `noindex`. Keep sitemap URLs equal to canonical URLs.","source":{"title":"Chrome for Developers, Document does not have a valid rel=canonical (Lighthouse audit)","url":"https://developer.chrome.com/docs/lighthouse/seo/canonical"}}, impl: m[207].default, project: false },
{ rule: {"id":"seo/hreflang-valid","title":"hreflang values are ISO 639-1 language codes with an optional script and ISO 3166-1 region (or x-default), linking absolute URLs.","severity":"moderate","applies":["html","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Write the language first, then an optional region, joined with a hyphen: `en`, `en-GB`, `pt-BR`, `zh-Hant`. Use absolute URLs, list every version on every version including itself, and add `x-default` for the language picker or auto-redirect page. Generate the set from the i18n configuration so it stays reciprocal.","source":{"title":"Chrome for Developers, Document doesn't have a valid hreflang (Lighthouse audit)","url":"https://developer.chrome.com/docs/lighthouse/seo/hreflang"}}, impl: m[208].default, project: false },
{ rule: {"id":"seo/jsonld-required","title":"Structured data has the properties Google requires for its type.","severity":"moderate","applies":["html","astro","vue","svelte","jsx","angular"],"stack":[],"requires":[],"fix":"Add the missing property from data that is visible on the page. If the page does not have it, remove the type; never fill in a rating, price or date that is not real.","source":{"title":"Google Search Central, structured data features","url":"https://developers.google.com/search/docs/appearance/structured-data/search-gallery"}}, impl: m[209].default, project: false },
{ rule: {"id":"seo/jsonld-type-supported","title":"Structured data for rich results uses types in Google's current search gallery, not retired ones such as FAQPage or HowTo.","severity":"minor","applies":["html","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Check the current search gallery before adding structured data, and spend the effort on types that still produce features for your content (Article, Breadcrumb, Product, Organization, Event, Recipe and others). Keep a retired type only when another consumer you care about reads it.","source":{"title":"Frontend Skills research notes, SEO (Google search gallery and retired rich results, read 2026-11-11)","url":"https://github.com/dawidolko/frontend-skills/blob/main/docs/sources/seo.md"}}, impl: m[210].default, project: false },
{ rule: {"id":"seo/jsonld-valid","title":"Every JSON-LD block is valid JSON with \"@context\" \"https://schema.org\" and a schema.org @type.","severity":"moderate","applies":["html","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Generate JSON-LD from an object with `JSON.stringify` (escape `\u003c` as `\u003c` when you inject it into HTML), or validate hand-written blocks. Use `\"@context\": \"https://schema.org\"` and a type from Google's current search gallery, describe only what is visible on the page, and test with the Rich Results Test.","source":{"title":"Chrome for Developers, Structured data is valid (Lighthouse audit)","url":"https://developer.chrome.com/docs/lighthouse/seo/structured-data"}}, impl: m[211].default, project: false },
{ rule: {"id":"seo/meta-description","title":"Each indexable page has its own meta description that summarises that page.","severity":"moderate","applies":["html"],"stack":[],"requires":[],"fix":"Write one or two sentences per page that say what is on it, in the page's language. Google states no length limit; long text is cut by width, so put the important part first. In frameworks use the metadata API (Next.js `metadata.description`, Nuxt `useSeoMeta({ description })`, Astro and SvelteKit layout props, Angular `Meta`).","source":{"title":"Chrome for Developers, Document does not have a meta description (Lighthouse audit)","url":"https://developer.chrome.com/docs/lighthouse/seo/meta-description"}}, impl: m[212].default, project: false },
{ rule: {"id":"seo/og-absolute-url","title":"Open Graph and social image and URL tags (og:image, og:url, twitter:image) use absolute https URLs.","severity":"minor","applies":["html","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Build the URL from the site's configured origin: `new URL('/img/share.png', site).href`. Use a 1200 × 630 image or larger, add `og:image:alt`, and keep these tags in the server-rendered HTML, not added by client script.","source":{"title":"Frontend Skills research notes, SEO (social metadata, read 2026-11-11)","url":"https://github.com/dawidolko/frontend-skills/blob/main/docs/sources/seo.md"}}, impl: m[213].default, project: false },
{ rule: {"id":"solid/effect-split","title":"In Solid 2 createEffect takes two functions, one that reads and one that acts.","severity":"serious","applies":["jsx"],"stack":["solid"],"requires":[],"fix":"Read the signals in the first function and return the value; do the work in the second, which receives it and may return a cleanup. A value derived from others is a `createMemo`, not an effect.","source":{"title":"Solid, Migrating to 2.0","url":"https://github.com/solidjs/solid/blob/main/documentation/solid-2.0/MIGRATION.md"}}, impl: m[215].default, project: false },
{ rule: {"id":"solid/for-over-map","title":"Lists of a Solid view use For, not map, so unchanged rows keep their DOM nodes.","severity":"moderate","applies":["jsx"],"stack":["solid"],"requires":[],"fix":"Use `\u003cFor each={items()}>`. For rows whose position is their identity, such as fixed slots, use `\u003cFor keyed={false}>` in Solid 2 or `\u003cIndex>` in Solid 1. A `map` over a constant array is fine.","source":{"title":"Solid, Lists","url":"https://docs.solidjs.com/guides/lists"}}, impl: m[216].default, project: false },
{ rule: {"id":"solid/native-attributes","title":"Solid JSX uses the names of HTML: class, for and tabindex, not className, htmlFor and tabIndex.","severity":"moderate","applies":["jsx"],"stack":["solid"],"requires":[],"fix":"Write `class`, `for`, `tabindex`, `readonly`, `maxlength`. Event handlers keep their camel case: `onClick`.","source":{"title":"Solid, Styling and assets","url":"https://docs.solidjs.com/building-apps/styling-and-assets"}}, impl: m[217].default, project: false },
{ rule: {"id":"solid/no-destructured-props","title":"Solid components read props.name; they never destructure props.","severity":"serious","applies":["jsx"],"stack":["solid"],"requires":[],"fix":"Take `props` and read `props.name` where it is used. Give defaults with `merge` (Solid 2) or `mergeProps` (Solid 1), and split off a rest with `omit` or `splitProps`.","source":{"title":"Solid, Components and JSX","url":"https://docs.solidjs.com/concepts/components-and-jsx"}}, impl: m[218].default, project: false },
{ rule: {"id":"solid/no-removed-api","title":"Solid 2 code does not use the imports and attributes that version 2 removed.","severity":"serious","applies":["jsx"],"stack":["solid"],"requires":[],"fix":"Import rendering from `@solidjs/web` and stores from `solid-js`, and use the new names: `Loading`, `Errored`, `merge`, `omit`, `onSettled`, an async `createMemo` in place of `createResource`, `class` in place of `classList`.","source":{"title":"Solid, Migrating to 2.0","url":"https://github.com/solidjs/solid/blob/main/documentation/solid-2.0/MIGRATION.md"}}, impl: m[219].default, project: false },
{ rule: {"id":"state/fetch-effect-cleanup","title":"An effect that fetches into state returns a cleanup that ignores or aborts stale responses.","severity":"moderate","applies":["jsx"],"stack":["react","next","preact"],"requires":[],"fix":"Return a cleanup: `let ignore = false … if (!ignore) setResults(json) … return () => { ignore = true }`, or pass an `AbortController` signal to `fetch` and call `abort()` in the cleanup. Better still, load page data with the framework (Server Components, route loaders) or a server-state library (TanStack Query, SWR), which handle races, caching and deduplication.","source":{"title":"React docs, You Might Not Need an Effect (fetching data)","url":"https://react.dev/learn/you-might-not-need-an-effect"}}, impl: m[220].default, project: false },
{ rule: {"id":"state/immer-mutate-or-return","title":"A Redux Toolkit or Immer reducer either mutates the draft or returns a new state, never both; no arrow that returns a mutation.","severity":"serious","applies":["jsx"],"stack":["redux"],"requires":[],"fix":"Give the arrow a block body (`(state, action) => { state.push(action.payload) }`), or put `void` before the mutation. To replace the state instead, return a new value and leave the draft alone: `(state, action) => state.filter((t) => t.id !== action.payload)`.","source":{"title":"Redux Toolkit docs, Writing reducers with Immer (source in the reduxjs/redux-toolkit repository)","url":"https://github.com/reduxjs/redux-toolkit/blob/master/docs/usage/immer-reducers.md"}}, impl: m[221].default, project: false },
{ rule: {"id":"state/pinia-store-to-refs","title":"State and getters taken out of a Pinia store go through storeToRefs(); plain destructuring freezes them at their first value.","severity":"serious","applies":["vue"],"stack":["pinia"],"requires":[],"fix":"Use `const { name, total } = storeToRefs(store)` for state and getters, or read them through the store (`cart.total`). Actions are bound to the store and may be destructured directly: `const { addItem } = cart`.","source":{"title":"Pinia docs, Defining a Store (destructuring from a store)","url":"https://pinia.vuejs.org/core-concepts/"}}, impl: m[222].default, project: false },
{ rule: {"id":"state/query-client-stable","title":"The QueryClient is created once - in useState(() => new QueryClient()) or a module helper - never in a component's render.","severity":"serious","applies":["jsx"],"stack":["tanstack-query"],"requires":[],"fix":"In a component, create it once: `const [queryClient] = useState(() => new QueryClient({ defaultOptions: { queries: { staleTime: 60_000 } } }))`. In a framework with server rendering, use a `getQueryClient()` helper that makes a new client per request on the server and reuses one in the browser. A plain client-only app may keep one module-level client.","source":{"title":"TanStack Query docs, Server Rendering and Hydration (create the QueryClient inside the app, in React state)","url":"https://tanstack.com/query/latest/docs/framework/react/guides/ssr"}}, impl: m[223].default, project: false },
{ rule: {"id":"state/query-error-state","title":"A component that reads a query (TanStack Query, SWR) also reads its error and shows it; it never renders only data.","severity":"moderate","applies":["jsx","vue","svelte"],"stack":["tanstack-query","swr"],"requires":[],"fix":"Read `error` (or `isError`/`status`) with `data`, and render three states: pending (a skeleton or \"Loading…\", announced with `role=\"status\"` where it matters), error (a message and a retry button calling `refetch()`), and success. For a whole area, `useSuspenseQuery` with a Suspense boundary and an error boundary is the alternative; a global `throwOnError` setup counts too (mark the line with `fs-ignore state/query-error-state`). Make the query function throw on HTTP errors (js/fetch-check-ok), or there is no error to show.","source":{"title":"TanStack Query docs, Queries (pending, error and success states)","url":"https://tanstack.com/query/latest/docs/framework/react/guides/queries"}}, impl: m[224].default, project: false },
{ rule: {"id":"state/query-key-deps","title":"A TanStack Query key holds every variable its query function reads, so a new id fetches new data instead of showing the old.","severity":"serious","applies":["jsx","vue","svelte"],"stack":["tanstack-query"],"requires":[],"fix":"Put every value the query function uses into the key, in order from general to specific: `queryKey: ['todo', id]`, `['todos', { status, page }]`. In Vue pass the ref or getter itself (`['todo', id]`), not `id.value`. Build keys and functions together with `queryOptions()` or a key factory so they cannot drift apart, and enable `@tanstack/query/exhaustive-deps` in ESLint.","source":{"title":"TanStack Query docs, Query Keys (if your query function depends on a variable, include it in your query key)","url":"https://tanstack.com/query/latest/docs/framework/react/guides/query-keys"}}, impl: m[225].default, project: false },
{ rule: {"id":"state/query-object-syntax","title":"TanStack Query 5 hooks take one options object; the v4 positional form useQuery(key, fn) and useMutation(fn) no longer works.","severity":"serious","applies":["jsx","vue","svelte"],"stack":["tanstack-query"],"requires":[],"fix":"Pass one object: `useQuery({ queryKey: ['todos'], queryFn: getTodos })`, `useMutation({ mutationFn: addTodo })`. While upgrading, also rename `cacheTime` to `gcTime` and `isLoading` (first load) to `isPending`.","source":{"title":"TanStack Query docs, Migrating to TanStack Query v5 (supports a single signature, one object)","url":"https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5"}}, impl: m[226].default, project: false },
{ rule: {"id":"state/redux-toolkit","title":"New and maintained Redux code uses Redux Toolkit's configureStore and createSlice, not the legacy createStore.","severity":"minor","applies":["jsx"],"stack":["redux"],"requires":[],"fix":"Replace `createStore(rootReducer)` with `configureStore({ reducer: { … } })` from `@reduxjs/toolkit`, then move reducers to `createSlice` one at a time. Server data belongs in RTK Query or TanStack Query rather than in hand-written thunks and slices.","source":{"title":"Redux docs, Why Redux Toolkit is how to use Redux today (source in the reduxjs/redux repository)","url":"https://github.com/reduxjs/redux/blob/master/docs/introduction/why-rtk-is-redux-today.md"}}, impl: m[227].default, project: false },
{ rule: {"id":"state/selector-stable-result","title":"A store selector returns existing values, not a new object or array on every call; pick fields one by one or use useShallow or shallowEqual.","severity":"serious","applies":["jsx"],"stack":["zustand","redux"],"requires":[],"fix":"Select one value per call (`const count = useStore((s) => s.count)`), or wrap a multi-value selector in `useShallow` (Zustand) or pass `shallowEqual` (React Redux). A derived list (`s.todos.filter(...)`) belongs in a memoized selector (`createSelector`) or is computed in the component from the raw slice.","source":{"title":"Zustand docs, Migrating to v5 (source in the pmndrs/zustand repository)","url":"https://github.com/pmndrs/zustand/blob/main/docs/reference/migrations/migrating-to-v5.md"}}, impl: m[228].default, project: false },
{ rule: {"id":"svelte/derived-not-effect","title":"A value computed from state is a $derived, not a $state that an $effect keeps in sync.","severity":"moderate","applies":["svelte"],"stack":["svelte","sveltekit"],"requires":[],"fix":"Declare the value with `$derived(expression)`, or `$derived.by(() => { ... })` for several statements. Deriveds can be overridden by assignment (an optimistic value) and recompute when their inputs change. Keep `$effect` for work outside Svelte: a canvas, a third-party widget (better: `{@attach}`), analytics.","source":{"title":"Svelte docs, $effect (when not to use $effect)","url":"https://svelte.dev/docs/svelte/$effect"}}, impl: m[229].default, project: false },
{ rule: {"id":"svelte/each-key","title":"An each block whose items hold state (inputs, bindings, components, transitions) is keyed by a unique id, never by the index.","severity":"moderate","applies":["svelte"],"stack":["svelte","sveltekit"],"requires":[],"fix":"Add the item's unique id in parentheses after the `as` part: `{#each todos as todo (todo.id)}`. If the data has no id, create one when the item is created (`crypto.randomUUID()`). A list of plain text that never holds state may stay unkeyed.","source":{"title":"Svelte docs, each (keyed each blocks)","url":"https://svelte.dev/docs/svelte/each"}}, impl: m[230].default, project: false },
{ rule: {"id":"svelte/kit-app-state","title":"Read page, navigating and updated from $app/state, not the $app/stores module that SvelteKit 3 removed.","severity":"moderate","applies":["svelte","jsx"],"stack":["sveltekit"],"requires":[],"fix":"`import { page, navigating, updated } from '$app/state'` and drop the `$` prefix: `$page.url.pathname` becomes `page.url.pathname`. These are read-only state objects, so read them in markup or in `$derived`. `npx sv migrate sveltekit-3` rewrites most imports.","source":{"title":"SvelteKit docs, Migrating to SvelteKit v3 ($app/stores removed)","url":"https://svelte.dev/docs/kit/migrating-to-sveltekit-3"}}, impl: m[231].default, project: false },
{ rule: {"id":"svelte/kit-form-actions","title":"A SvelteKit form posts to a form action (method and action) and is enhanced with use:enhance, not handled only by onsubmit.","severity":"moderate","applies":["svelte"],"stack":["sveltekit"],"requires":[],"fix":"Give the form `method=\"POST\"` and, for a named action, `action=\"?/create\"`; handle it in `actions` of `+page.server.js`, return `fail(400, { values, errors })` for invalid input, and add `use:enhance` from `$app/forms` for a submit without a reload. A search or filter form uses `method=\"GET\"` and reads `url.searchParams` in `load`. A form spread from a remote function (`\u003cform {...createPost}>`) is fine.","source":{"title":"SvelteKit docs, Form actions (progressive enhancement)","url":"https://svelte.dev/docs/kit/form-actions"}}, impl: m[232].default, project: false },
{ rule: {"id":"svelte/kit-page-title","title":"Every SvelteKit page sets its own descriptive title in svelte:head, or its layout renders a title from page data.","severity":"serious","applies":["project"],"stack":["sveltekit"],"requires":[],"fix":"Put `\u003csvelte:head>\u003ctitle>Orders – Example Shop\u003c/title>\u003c/svelte:head>` in each `+page.svelte`, most specific part first. For many pages, return `title` from `load` and render `\u003ctitle>{page.data.title}\u003c/title>` once in `+layout.svelte` (with `page` from `$app/state`). An SEO component that receives a `title` prop counts.","source":{"title":"SvelteKit docs, Accessibility (route announcements)","url":"https://svelte.dev/docs/kit/accessibility"}}, impl: m[233].default, project: true },
{ rule: {"id":"svelte/kit-shared-server-state","title":"Server code of a SvelteKit app never keeps per-request data in module-level variables; the module is shared by every user.","severity":"serious","applies":["project"],"stack":["sveltekit"],"requires":[],"fix":"Keep request data inside the function: read the user from `event.locals` (set it in `handle`), pass it through the return value of `load`, and persist anything that must outlive the request in a database or a cookie. A module-level constant (configuration, a client object) is fine; a cache must be keyed and must hold public data only.","source":{"title":"SvelteKit docs, State management (avoid shared state on the server, no side effects in load)","url":"https://svelte.dev/docs/kit/state-management"}}, impl: m[234].default, project: true },
{ rule: {"id":"svelte/no-legacy-syntax","title":"New Svelte 5 code uses runes and the new syntax, not export let, $:, on:event, slot or svelte:component.","severity":"minor","applies":["svelte"],"stack":["svelte","sveltekit"],"requires":[],"fix":"| Svelte 4 | Svelte 5 |\n| --- | --- |\n| `export let title` | `let { title } = $props()` |\n| `$: total = a + b` | `let total = $derived(a + b)`; a side effect goes into an event handler, or `$effect` as a last resort |\n| `on:click={save}`, `createEventDispatcher` | `onclick={save}`; callback props (`onsave`) |\n| `\u003cslot />`, `\u003cslot name=\"x\">` | `{@render children?.()}`, snippet props |\n| `\u003csvelte:component this={C} />` | `\u003cC />` (a component in a variable is dynamic) |\n| `$$props`, `$$restProps` | `let { a, ...rest } = $props()` |\n\n`npx sv migrate svelte-5` converts most of this. A project still on Svelte 4 (the profile says so) is not checked.","source":{"title":"Svelte docs, Best practices (avoid legacy features)","url":"https://svelte.dev/docs/svelte/best-practices"}}, impl: m[235].default, project: false },
{ rule: {"id":"svelte/props-derived","title":"A top-level value computed from props is a $derived; a plain let or const keeps only the first value.","severity":"moderate","applies":["svelte"],"stack":["svelte","sveltekit"],"requires":[],"fix":"Wrap the expression in `$derived(...)` (or `$derived.by` for a block). If you really want the first value only, say so: `let initial = $state(untrack(() => value))` or name it `initialValue`.","source":{"title":"Svelte docs, Best practices ($props)","url":"https://svelte.dev/docs/svelte/best-practices"}}, impl: m[236].default, project: false },
{ rule: {"id":"svelte/window-events","title":"Listen to window and document events with svelte:window and svelte:document, not addEventListener in $effect or onMount.","severity":"minor","applies":["svelte"],"stack":["svelte","sveltekit"],"requires":[],"fix":"`\u003csvelte:window onkeydown={onKey} />`, `\u003csvelte:document onvisibilitychange={sync} />`, and `bind:innerWidth`, `bind:scrollY` or `bind:online` on `\u003csvelte:window>` for the common values. For an element listener that needs options, use an attachment (`{@attach}`) that returns its cleanup.","source":{"title":"Svelte docs, Best practices (events)","url":"https://svelte.dev/docs/svelte/best-practices"}}, impl: m[237].default, project: false },
{ rule: {"id":"tailwind/conflicting-utilities","title":"One element never carries two utilities that set the same property under the same variant (p-2 p-4, flex grid).","severity":"minor","applies":["html","angular","vue","svelte","astro","jsx"],"stack":["tailwind"],"requires":[],"fix":"Keep one of them. When a component takes extra classes from its caller, give it explicit props for its variants (`size=\"lg\"`) instead of letting callers append overrides, or merge class lists with a helper that resolves conflicts (such as `tailwind-merge`). Different variants are fine: `block md:flex`.","source":{"title":"Tailwind CSS docs, Styling with utility classes (managing style conflicts)","url":"https://tailwindcss.com/docs/styling-with-utility-classes"}}, impl: m[238].default, project: false },
{ rule: {"id":"tailwind/hover-only-reveal","title":"Content or controls revealed with hover: are also revealed on focus (focus-within:, group-focus-within:), never on hover alone.","severity":"moderate","applies":["html","angular","vue","svelte","astro","jsx"],"stack":["tailwind"],"requires":[],"fix":"Add the focus variant beside every hover reveal: `group-hover:opacity-100 group-focus-within:opacity-100` (or `focus-visible:` on the control itself). Better still, keep important actions visible and use hover only to emphasise them.","source":{"title":"Tailwind CSS docs, Upgrade guide (hover styles apply only on devices that support hover)","url":"https://tailwindcss.com/docs/upgrade-guide"}}, impl: m[239].default, project: false },
{ rule: {"id":"tailwind/motion-safe","title":"Decorative Tailwind animations (animate-bounce, animate-ping, animate-pulse) run under motion-safe: or stop under motion-reduce:.","severity":"minor","applies":["html","angular","vue","svelte","astro","jsx"],"stack":["tailwind"],"requires":[],"fix":"Prefix decorative animations with `motion-safe:` (`motion-safe:animate-bounce`), or stop them with `motion-reduce:animate-none`. A loading spinner (`animate-spin`) may keep running, since it tells the user something is happening; consider a slower or static indicator under `motion-reduce:`.","source":{"title":"Tailwind CSS docs, Hover, focus and other states (prefers-reduced-motion)","url":"https://tailwindcss.com/docs/hover-focus-and-other-states"}}, impl: m[240].default, project: false },
{ rule: {"id":"tailwind/no-dynamic-class","title":"Write every Tailwind class as a complete string; never build one from fragments such as bg-${color}-500.","severity":"moderate","applies":["html","angular","vue","svelte","astro","jsx"],"stack":["tailwind"],"requires":[],"fix":"Map each state to a complete class string and pick one: `const tone = { danger: 'bg-red-600 text-white', ok: 'bg-green-600 text-white' }[status]`. For values that really are dynamic (a user's chosen colour), set a CSS variable in `style` and use it in a class: `style={{ '--accent': color }}` with `bg-(--accent)`.","source":{"title":"Tailwind CSS docs, Detecting classes in source files (dynamic class names)","url":"https://tailwindcss.com/docs/detecting-classes-in-source-files"}}, impl: m[241].default, project: false },
{ rule: {"id":"tailwind/no-preprocessor","title":"Do not run Tailwind CSS 4 through Sass, Less or Stylus; use plain CSS with native nesting and variables.","severity":"moderate","applies":["project"],"stack":["tailwind"],"requires":[],"fix":"Rename the Tailwind entry from `.scss` to `.css` and replace Sass features with CSS: nesting is native, `$variables` become `@theme` or `:root` custom properties, mixins become `@utility` or components, `@use` partials become `@import \"./file.css\"`. Keep Sass only for an old part of the code base that does not use Tailwind, and plan its removal.","source":{"title":"Tailwind CSS docs, Compatibility (Sass, Less, and Stylus)","url":"https://tailwindcss.com/docs/compatibility"}}, impl: m[242].default, project: true },
{ rule: {"id":"tailwind/sr-only-label","title":"The only text of a button or link is never hidden with hidden; use sr-only (with md:not-sr-only to show it on wider screens).","severity":"serious","applies":["html","angular","vue","svelte","astro","jsx"],"stack":["tailwind"],"requires":[],"fix":"Use `sr-only` for text that should be read but not seen, and `md:not-sr-only` where it should also be seen on wider screens: `\u003cspan class=\"sr-only md:not-sr-only\">Menu\u003c/span>`. Alternatively give the control `aria-label`. Mark the icon itself `aria-hidden=\"true\"`.","source":{"title":"Tailwind CSS docs, display (sr-only and not-sr-only)","url":"https://tailwindcss.com/docs/display"}}, impl: m[243].default, project: false },
{ rule: {"id":"tailwind/theme-tokens","title":"An arbitrary value used again and again (bg-[#0a7a3e], p-[18px]) becomes a theme variable in @theme with its own utility.","severity":"minor","applies":["html","angular","vue","svelte","astro","jsx"],"stack":["tailwind"],"requires":[],"fix":"Define it once in the CSS entry file: `@theme { --color-brand-600: #0a7a3e; --spacing-gutter: 1.125rem; }`, then use the generated utilities (`bg-brand-600`, `p-gutter`) and the CSS variable (`var(--color-brand-600)`) wherever plain CSS needs it. Tokens that are not Tailwind namespaces go in `:root` (see `css/design-tokens`).","source":{"title":"Tailwind CSS docs, Theme variables","url":"https://tailwindcss.com/docs/theme"}}, impl: m[244].default, project: false },
{ rule: {"id":"tailwind/v4-entry","title":"In Tailwind CSS 4, load Tailwind with @import \"tailwindcss\" and a legacy JS config with @config; @tailwind directives do nothing.","severity":"moderate","applies":["project"],"stack":["tailwind"],"requires":[],"fix":"Run `npx @tailwindcss/upgrade` (Node.js 20 or newer) on a clean branch. By hand: replace the three directives with `@import \"tailwindcss\";`, move the theme into `@theme { ... }` in that CSS file, or keep the JS config for now with `@config \"../tailwind.config.js\";` right after the import.","source":{"title":"Tailwind CSS docs, Upgrade guide (removed @tailwind directives, using a JavaScript config file)","url":"https://tailwindcss.com/docs/upgrade-guide"}}, impl: m[245].default, project: true },
{ rule: {"id":"test/await-user-event","title":"Every user-event call in a test is awaited.","severity":"serious","applies":["jsx"],"stack":["testing-library"],"requires":[],"fix":"Make the test function `async` and put `await` in front of each `user.click()`, `user.type()` and `user.keyboard()`.","source":{"title":"Testing Library, user-event, introduction","url":"https://testing-library.com/docs/user-event/intro"}}, impl: m[246].default, project: false },
{ rule: {"id":"test/no-fixed-wait","title":"Tests wait for conditions, never for a fixed time (no waitForTimeout, cy.wait(ms) or setTimeout sleeps).","severity":"moderate","applies":["jsx"],"stack":["vitest","jest","playwright","cypress"],"requires":[],"fix":"Wait for what the user waits for: Playwright web-first assertions (`await expect(locator).toBeVisible()`, `toHaveText`, `toHaveURL`), Cypress route aliases (`cy.intercept(...).as('save')` then `cy.wait('@save')`) and assertions, Testing Library `findBy*` queries. In unit tests control time with fake timers (`vi.useFakeTimers()`, `jest.useFakeTimers()`).","source":{"title":"Playwright, Page waitForTimeout (discouraged)","url":"https://playwright.dev/docs/api/class-page#page-wait-for-timeout"}}, impl: m[247].default, project: false },
{ rule: {"id":"test/no-focused-tests","title":"No focused tests (.only, fit, fdescribe) are committed; they silently skip the rest of the suite.","severity":"serious","applies":["jsx"],"stack":["vitest","jest","playwright","cypress"],"requires":[],"fix":"Remove `.only`, `fit` and `fdescribe` before committing. Make CI refuse them: Playwright `forbidOnly: !!process.env.CI`, Vitest `--allowOnly=false` (the default in CI), or the lint rules `vitest/no-focused-tests`, `jest/no-focused-tests`, `mocha/no-exclusive-tests` for Cypress.","source":{"title":"Playwright, Test configuration (forbidOnly)","url":"https://playwright.dev/docs/api/class-testconfig#test-config-forbid-only"}}, impl: m[248].default, project: false },
{ rule: {"id":"test/web-first-assertions","title":"Playwright tests assert with auto-retrying web-first matchers (toBeVisible, toHaveText), not on values read once.","severity":"moderate","applies":["jsx"],"stack":["playwright"],"requires":[],"fix":"Use the matcher that waits: `await expect(locator).toBeVisible()`, `toHaveText`, `toHaveValue`, `toHaveAttribute`, `toHaveCount`, `toBeChecked`, `toHaveURL`. Locate with user-facing locators (`getByRole`, `getByLabel`, `getByText`).","source":{"title":"Playwright, Best Practices (use web first assertions)","url":"https://playwright.dev/docs/best-practices#use-web-first-assertions"}}, impl: m[249].default, project: false },
{ rule: {"id":"tooling/manifest-complete","title":"The web app manifest has a name, a start_url, a display mode and icons of 192 and 512 pixels.","severity":"moderate","applies":["project"],"stack":[],"requires":[],"fix":"Add the missing members. Export the icons from one vector file, and add a separate icon with `\"purpose\": \"maskable\"` whose drawing stays inside the inner 80 percent.","source":{"title":"web.dev, Learn PWA, Web app manifest","url":"https://web.dev/learn/pwa/web-app-manifest"}}, impl: m[250].default, project: true },
{ rule: {"id":"ts/isolated-modules","title":"A Vite project's tsconfig sets isolatedModules or verbatimModuleSyntax, so code the bundler compiles file by file type-checks the same way.","severity":"minor","applies":["project"],"stack":["typescript","vite"],"requires":[],"fix":"Add `\"verbatimModuleSyntax\": true` (which implies isolated modules and keeps imports exactly as written) or at least `\"isolatedModules\": true`, then write `import type { User } from './types'` for type-only imports. Run `tsc --noEmit` (or `vue-tsc`, `svelte-check`, `astro check`) in CI, since the build itself does not check types.","source":{"title":"Vite, Features (TypeScript, isolatedModules)","url":"https://vite.dev/guide/features#isolatedmodules"}}, impl: m[252].default, project: true },
{ rule: {"id":"ts/no-deprecated-options","title":"A TypeScript 6 or 7 tsconfig uses no option deprecated in 6.0 and removed in 7.0 (baseUrl, moduleResolution node, target es5).","severity":"moderate","applies":["project"],"stack":["typescript"],"requires":[],"fix":"For browser code built by a bundler: `\"module\": \"esnext\"`, `\"moduleResolution\": \"bundler\"`, a modern `target` (`es2022` or later). Replace `baseUrl` with `paths` entries relative to the config (`\"@/*\": [\"./src/*\"]`). Remove `downlevelIteration`, `outFile`, `esModuleInterop: false`, `allowSyntheticDefaultImports: false` and AMD, UMD or SystemJS modules.","source":{"title":"TypeScript 6.0 release notes (deprecations, removed in TypeScript 7.0)","url":"https://www.typescriptlang.org/docs/handbook/release-notes/typescript-6-0.html"}}, impl: m[253].default, project: true },
{ rule: {"id":"ts/no-explicit-any","title":"Type values with a real type or unknown (then narrow), never any.","severity":"moderate","applies":["jsx","vue","svelte","astro"],"stack":["typescript"],"requires":[],"fix":"Use the real type, a generic, or `unknown` and narrow it before use (`typeof`, `instanceof`, `in`, a type guard, or a schema validator at the boundary). In `catch (err)`, leave the type off: with `strict` it is `unknown`. For a third-party gap, write a small declaration instead of `any`.","source":{"title":"TypeScript handbook, More on functions (unknown)","url":"https://www.typescriptlang.org/docs/handbook/2/functions.html#unknown"}}, impl: m[254].default, project: false },
{ rule: {"id":"ts/no-ts-ignore","title":"Silence a type error with @ts-expect-error and a reason, never @ts-ignore or @ts-nocheck.","severity":"minor","applies":["jsx","vue","svelte","astro"],"stack":["typescript"],"requires":[],"fix":"Fix the type. When that is not possible today, use `// @ts-expect-error \u003cwhy, and when it can go>`: it hides the error and itself fails as soon as the error disappears, so it is removed on time.","source":{"title":"TypeScript 3.9 release notes (ts-expect-error comments)","url":"https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-9.html#-ts-expect-error-comments"}}, impl: m[255].default, project: false },
{ rule: {"id":"ts/strict","title":"TypeScript runs with strict on; no config turns strict or one of its checks (strictNullChecks, noImplicitAny...) off.","severity":"moderate","applies":["project"],"stack":["typescript"],"requires":[],"fix":"Remove `\"strict\": false` and any strict flag set to `false`. TypeScript 6.0 and later turn `strict` on by default; on 5.x write `\"strict\": true`. In a large old codebase, turn it on and silence the existing errors file by file with `// @ts-expect-error` and a reason, so new code is strict from today.","source":{"title":"TypeScript, TSConfig reference (strict)","url":"https://www.typescriptlang.org/tsconfig/#strict"}}, impl: m[256].default, project: true },
{ rule: {"id":"ts/validate-untrusted","title":"Data from outside the program (fetch, JSON.parse, storage) is validated at run time, not given a type with as or an annotation.","severity":"moderate","applies":["jsx","vue","svelte","astro"],"stack":["typescript"],"requires":[],"fix":"Treat the value as `unknown` and validate it once where it enters: a schema (Valibot, Zod Mini, or the validator the project already uses) that returns typed data or throws, or a hand-written type guard for a small shape. Pass the checked value inward; inner code then needs no casts.","source":{"title":"TypeScript handbook, More on functions (unknown, the JSON.parse example)","url":"https://www.typescriptlang.org/docs/handbook/2/functions.html#unknown"}}, impl: m[257].default, project: false },
{ rule: {"id":"ui/angular-aria-name","title":"A listbox, toolbar, tree, grid or tab list of Angular Aria has a name.","severity":"serious","applies":["angular"],"stack":["angular-aria"],"requires":[],"fix":"Add `aria-label`, or `aria-labelledby` with the id of the heading that is already on the screen.","source":{"title":"Angular Aria, overview","url":"https://angular.dev/guide/aria/overview"}}, impl: m[258].default, project: false },
{ rule: {"id":"ui/as-child-single","title":"A part with asChild has exactly one element as its child.","severity":"serious","applies":["jsx"],"stack":["radix","shadcn","ark-ui"],"requires":[],"fix":"Wrap the content in one element, usually a `\u003cbutton type=\"button\">` or a link, and put icon and text inside it. The element must accept a ref and spread its props.","source":{"title":"Ark UI, Composition","url":"https://ark-ui.com/docs/guides/composition"}}, impl: m[259].default, project: false },
{ rule: {"id":"ui/base-ui-render","title":"Base UI parts are composed with the render prop; asChild does nothing there.","severity":"serious","applies":["jsx"],"stack":["base-ui","shadcn"],"requires":[],"fix":"Pass the element to `render` and leave its content as children of the part: `\u003cDialog.Trigger render={\u003cButton />}>Edit\u003c/Dialog.Trigger>`. A custom component must forward the ref and spread the props it receives.","source":{"title":"Base UI, Composition","url":"https://base-ui.com/react/handbook/composition"}}, impl: m[260].default, project: false },
{ rule: {"id":"ui/bits-child-props","title":"A child snippet of Bits UI spreads the props it receives on its element.","severity":"serious","applies":["svelte"],"stack":["bits-ui"],"requires":[],"fix":"Write `{...props}` on the element the snippet renders. For floating content spread `wrapperProps` on an outer element without styles and `props` on the inner one.","source":{"title":"Bits UI, Child Snippet","url":"https://bits-ui.com/docs/child-snippet"}}, impl: m[261].default, project: false },
{ rule: {"id":"ui/dialog-title","title":"The content of a library dialog has its Title part, visible or visually hidden.","severity":"serious","applies":["jsx","vue","svelte"],"stack":["radix","shadcn","base-ui","bits-ui","reka-ui","kobalte","ark-ui","headlessui"],"requires":[],"fix":"Add the title part with the words of the action that opened the dialog. When the design has no headline, keep the part and hide it with the visually hidden utility of the library.","source":{"title":"Radix Primitives, Dialog, Title","url":"https://www.radix-ui.com/primitives/docs/components/dialog#title"}}, impl: m[262].default, project: false },
{ rule: {"id":"ui/field-label-part","title":"A field of a component library has its Label part, or an aria-label.","severity":"serious","applies":["jsx"],"stack":["react-aria","ark-ui"],"requires":[],"fix":"Put `\u003cLabel>` (React Aria) or `\u003cSelect.Label>`, `\u003cField.Label>` (Ark UI) inside the root. When the design shows no label, as in a search field with a visible button, give the root an `aria-label`.","source":{"title":"React Aria, Quality, labeling","url":"https://react-aria.adobe.com/quality"}}, impl: m[263].default, project: false },
{ rule: {"id":"ui/icon-button-label","title":"A Button with an icon size has a name in aria-label or visually hidden text.","severity":"serious","applies":["jsx","vue","svelte"],"stack":["shadcn","radix","base-ui","bits-ui","reka-ui"],"requires":[],"fix":"Add `aria-label` with the action and its object (\"Delete order 42\"), or a `\u003cspan className=\"sr-only\">`. A tooltip helps people who see, but it is not the name.","source":{"title":"shadcn/ui, Button","url":"https://ui.shadcn.com/docs/components/button"}}, impl: m[264].default, project: false },
{ rule: {"id":"ui/library-icon-button-name","title":"An icon button of Vuetify or PrimeVue has an aria-label.","severity":"serious","applies":["vue"],"stack":["vuetify","primevue"],"requires":[],"fix":"Add `aria-label` with the action and its object. A tooltip is not a name: it shows on hover only.","source":{"title":"Vuetify, Accessibility","url":"https://vuetifyjs.com/en/features/accessibility/"}}, impl: m[265].default, project: false },
{ rule: {"id":"ui/primevue-old-names","title":"PrimeVue components are imported by their present names.","severity":"serious","applies":["vue","jsx"],"stack":["primevue"],"requires":[],"fix":"Use the new component: DatePicker, Select, InputTags, ToggleSwitch, Popover, Tabs, Message. Presets come from `@primeuix/themes`. Check the props after the rename, for example `overlayClass` instead of `panelClass`.","source":{"title":"PrimeVue, Migration to v5","url":"https://primevue.dev/migration/v5"}}, impl: m[266].default, project: false },
{ rule: {"id":"ux/disabled-submit","title":"The submit button stays enabled; submitting shows what is missing.","severity":"moderate","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Leave the button enabled, validate on submit, move focus to the first field with an error and explain each error next to its field. Disable only while a request is running, or better keep the button and ignore the second click.","source":{"title":"GOV.UK Design System, Button, disabled buttons","url":"https://design-system.service.gov.uk/components/button/#disabled-buttons"}}, impl: m[267].default, project: false },
{ rule: {"id":"ux/no-reset-button","title":"A form has no reset button next to submit.","severity":"minor","applies":["html","angular","vue","svelte","astro","jsx"],"stack":[],"requires":[],"fix":"Remove the button. If people really start over often, as with search filters, offer \"Clear filters\" as a quieter action, away from the main button, and keep an undo.","source":{"title":"MDN, input type reset","url":"https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/reset"}}, impl: m[268].default, project: false },
{ rule: {"id":"vue/computed-pure","title":"A computed getter only derives a value - no async work, no requests and no changes to other state.","severity":"moderate","applies":["vue"],"stack":["vue","nuxt"],"requires":[],"fix":"Keep the getter a pure function of its sources. Load data in a watcher (`watch(id, load, { immediate: true })`), a data library or the framework's loader (`useFetch` in Nuxt), store the result in a ref, and derive from that ref in the computed.","source":{"title":"Vue docs, Computed Properties (getters should be side-effect free)","url":"https://vuejs.org/guide/essentials/computed"}}, impl: m[269].default, project: false },
{ rule: {"id":"vue/detailed-props","title":"Declare props with their types (an object with type, or a TypeScript type), not as a bare array of names.","severity":"minor","applies":["vue"],"stack":["vue","nuxt"],"requires":[],"fix":"Use the type-based declaration in TypeScript (`defineProps\u003c{ status: 'open' | 'closed'; items: Item[] }>()`) or the object form with `type`, `required` and, where useful, `validator`. Give optional props defaults with `withDefaults` or destructuring defaults (Vue 3.5).","source":{"title":"Vue Style Guide, Priority A (use detailed prop definitions)","url":"https://vuejs.org/style-guide/rules-essential"}}, impl: m[270].default, project: false },
{ rule: {"id":"vue/link-for-navigation","title":"Navigate with RouterLink or NuxtLink, not a button whose click handler only calls router.push or navigateTo.","severity":"moderate","applies":["vue"],"stack":["vue","nuxt"],"requires":[],"fix":"Use `\u003cRouterLink to=\"/pricing\">` (Vue Router) or `\u003cNuxtLink to=\"/pricing\">` (Nuxt), and style it as a button if the design wants one. Keep `router.push` and `navigateTo` for navigation that follows an action, such as after a form is saved.","source":{"title":"Vue Router docs, Programmatic navigation (router.push is what RouterLink calls)","url":"https://router.vuejs.org/guide/essentials/navigation"}}, impl: m[271].default, project: false },
{ rule: {"id":"vue/multi-word-names","title":"Name components with two or more words (TodoItem, not Item); App, pages and layouts are exempt.","severity":"minor","applies":["project"],"stack":["vue","nuxt"],"requires":[],"fix":"Rename the file and its uses to two or more words: `AppHeader.vue`, `BaseButton.vue`, `TodoItem.vue`. A common prefix (`App`, `Base`, `The`) groups app-wide components. Route views (`pages/`, `views/`), layouts and the root `App.vue` are not used as tags and need no change.","source":{"title":"Vue Style Guide, Priority A (use multi-word component names)","url":"https://vuejs.org/style-guide/rules-essential"}}, impl: m[272].default, project: true },
{ rule: {"id":"vue/no-index-key","title":"A v-for key comes from the item's data, not from the loop index, when the list can change.","severity":"moderate","applies":["vue"],"stack":["vue","nuxt"],"requires":[],"fix":"Use an id from the data (`:key=\"item.id\"`). If the data has none, add ids when you create or load the items (`crypto.randomUUID()`), not in the template. The index is acceptable only for a static list that never reorders and holds no state.","source":{"title":"Vue docs, List Rendering (maintaining state with key)","url":"https://vuejs.org/guide/essentials/list"}}, impl: m[273].default, project: false },
{ rule: {"id":"vue/no-mutating-props","title":"A component never changes its props (or objects and arrays inside them); it emits an event or keeps a local copy.","severity":"moderate","applies":["vue"],"stack":["vue","nuxt"],"requires":[],"fix":"Emit an event and let the owner change its state (`emit('update:modelValue', value)`, or `defineModel()` for a two-way binding). For a value the child edits locally, copy it: `const draft = ref(props.initialValue)`, or `computed` for a derived value. Sort a copy: `[...props.items].sort(...)` or `toSorted()`.","source":{"title":"Vue docs, Props (one-way data flow, mutating object and array props)","url":"https://vuejs.org/guide/components/props"}}, impl: m[274].default, project: false },
{ rule: {"id":"vue/no-reactivity-loss","title":"Never destructure or reassign a reactive() object; use toRefs, a ref, or change its properties.","severity":"moderate","applies":["vue"],"stack":["vue","nuxt"],"requires":[],"fix":"Prefer `ref()` for state you replace as a whole (`user.value = next`). To pass parts of a reactive object around, use `toRefs(state)` or `toRef(state, 'count')`, or a getter (`() => state.count`). To update many fields, mutate in place: `Object.assign(state, next)`. Props destructured in `\u003cscript setup>` stay reactive since Vue 3.5; wrap them in a getter when passing them to `watch`.","source":{"title":"Vue docs, Reactivity Fundamentals (limitations of reactive)","url":"https://vuejs.org/guide/essentials/reactivity-fundamentals"}}, impl: m[275].default, project: false },
{ rule: {"id":"vue/no-v-if-with-v-for","title":"Never put v-if and v-for on the same element; filter in a computed list or move v-if to a wrapper.","severity":"moderate","applies":["vue"],"stack":["vue","nuxt"],"requires":[],"fix":"Filter in a computed property and loop over it (`v-for=\"user in activeUsers\"`). To hide the whole list, put `v-if` on a wrapper element or a `\u003ctemplate>` around the loop.","source":{"title":"Vue docs, List Rendering (v-for with v-if)","url":"https://vuejs.org/guide/essentials/list"}}, impl: m[276].default, project: false },
{ rule: {"id":"vue/ref-value-in-script","title":"In script code, read and compare a ref or computed through .value; the ref object itself is always truthy.","severity":"moderate","applies":["vue"],"stack":["vue","nuxt"],"requires":[],"fix":"Use `.value` in script: `if (isOpen.value)`, `count.value + 1`. In the template keep the plain name. If a value never needs to be reactive on its own, group it in an object returned from a composable rather than mixing refs and plain values.","source":{"title":"Vue docs, Reactivity Fundamentals (declaring reactive state with ref)","url":"https://vuejs.org/guide/essentials/reactivity-fundamentals"}}, impl: m[277].default, project: false },
{ rule: {"id":"vue/require-v-for-key","title":"Every v-for gives its items a :key from the data; on a template v-for the key goes on the template tag.","severity":"moderate","applies":["vue"],"stack":["vue","nuxt"],"requires":[],"fix":"Bind a stable, unique value from the item: `:key=\"item.id\"`. On `\u003ctemplate v-for>`, put the key on the `\u003ctemplate>` itself (Vue 3), not on its children.","source":{"title":"Vue docs, List Rendering (maintaining state with key)","url":"https://vuejs.org/guide/essentials/list"}}, impl: m[278].default, project: false },
{ rule: {"id":"webc/constructor-no-attributes","title":"A custom element constructor never reads or adds attributes or children; do that in connectedCallback.","severity":"serious","applies":["jsx","html"],"stack":[],"requires":[],"fix":"In the constructor only call `super()`, set default state, attach the shadow root and add listeners. Read attributes in `connectedCallback` or `attributeChangedCallback` (list them in `observedAttributes`), and set a default role or state through `ElementInternals` (`this.internals.role = 'button'`) instead of adding attributes to the host.","source":{"title":"HTML Standard, Requirements for custom element constructors and reactions","url":"https://html.spec.whatwg.org/multipage/custom-elements.html"}}, impl: m[280].default, project: false },
{ rule: {"id":"webc/host-hidden","title":"Shadow styles that give :host a display also add :host([hidden]) { display none }, or the hidden attribute stops working.","severity":"moderate","applies":["jsx","html","css","scss"],"stack":[],"requires":[],"fix":"Next to every `:host { display: … }`, add `:host([hidden]) { display: none; }`. Keep the default display as the first rule of the component's styles so it is easy to find.","source":{"title":"web.dev, Custom element best practices (:host display and hidden)","url":"https://web.dev/articles/custom-elements-best-practices"}}, impl: m[281].default, project: false },
{ rule: {"id":"webc/lit-class-fields","title":"In JavaScript, a Lit reactive property is never also declared as a class field; the field hides Lit's accessor and updates stop.","severity":"serious","applies":["jsx"],"stack":["lit"],"requires":[],"fix":"In JavaScript, set initial values in the constructor after `super()`: `this.open = false`. With decorators in JavaScript, use `accessor` (`@property() accessor open = false`). In TypeScript, set `useDefineForClassFields: false` in `tsconfig.json`, or use `declare` or `accessor` on the field.","source":{"title":"Lit, Reactive properties (avoiding issues with class fields)","url":"https://lit.dev/docs/components/properties/"}}, impl: m[282].default, project: false },
{ rule: {"id":"webc/lit-immutable-updates","title":"A Lit reactive array is replaced, not mutated in place (push, splice, sort), unless requestUpdate() follows.","severity":"moderate","applies":["jsx"],"stack":["lit"],"requires":[],"fix":"Assign a new array: `this.items = [...this.items, item]`, `this.items = this.items.filter(…)`, `this.items = this.items.toSorted(compare)`. If a mutation is really needed for performance, call `this.requestUpdate()` right after it, knowing that children holding the same array still do not update.","source":{"title":"Lit, Reactive properties (mutating object and array properties)","url":"https://lit.dev/docs/components/properties/"}}, impl: m[283].default, project: false },
{ rule: {"id":"webc/lit-unsafe-html","title":"Lit's unsafeHTML, unsafeSVG and unsafeStatic only receive strings the developer wrote or sanitized, never data.","severity":"serious","applies":["jsx"],"stack":["lit"],"requires":[],"fix":"Render data with a normal expression (`${comment}`) and build structure with templates. When rich text must be shown, sanitize it first (`unsafeHTML(DOMPurify.sanitize(html))`, or the Sanitizer API's `setHTML()` where supported) and keep that in one helper. Use `unsafeStatic` only with constants, such as a tag name chosen from a fixed list.","source":{"title":"Lit, Built-in directives (unsafeHTML, unsafeSVG)","url":"https://lit.dev/docs/templates/directives/"}}, impl: m[284].default, project: false },
{ rule: {"id":"webc/no-customized-builtins","title":"Build autonomous custom elements that wrap a native element; do not extend built-ins with is=, which Safari does not support.","severity":"moderate","applies":["jsx","html","vue","svelte","astro","angular"],"stack":[],"requires":[],"fix":"Define an autonomous element (`\u003cfancy-button>`) and put a real `\u003cbutton>` inside its shadow root, or keep the native element and add the behaviour with a small script or a framework directive. If you depend on `is=`, load a polyfill and test in Safari.","source":{"title":"MDN, Using custom elements (types of custom element)","url":"https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_custom_elements"}}, impl: m[285].default, project: false },
{ rule: {"id":"webc/valid-name","title":"A custom element name is lowercase, starts with a letter, contains a hyphen and is not a reserved name, or define() throws.","severity":"serious","applies":["jsx","html","vue","svelte","astro"],"stack":[],"requires":[],"fix":"Use a lowercase name with a hyphen, ideally with a project prefix: `acme-button`, `x-date-picker`. Avoid the reserved names `annotation-xml`, `color-profile`, `font-face`, `font-face-src`, `font-face-uri`, `font-face-format`, `font-face-name` and `missing-glyph`.","source":{"title":"HTML Standard, Custom elements (valid custom element name)","url":"https://html.spec.whatwg.org/multipage/custom-elements.html"}}, impl: m[286].default, project: false }
];
self.frontendSkills = { version: "1.1.0", audit: m[4].snippetAudit(checks), rules: checks.map((c) => c.rule) };
})();
