/*
 * Small helpers that rule checks share: reading an attribute, telling a static value from a bound one, the class
 * tokens of an element, and whether a file is a whole HTML document. A check that needs something else should add
 * it here rather than re-implement it, so all rules read elements the same way.
 * mayHave: True when the element has the attribute, or may have it through a spread.
 * staticValue: The literal value of an attribute, or null when it is missing or bound to an expression.
 * literal: A JSX/Vue/Svelte expression that is a plain string or number literal, unwrapped; otherwise null.
 * classTokens: The static class tokens of an element (class, className, Vue :class string literals are not
 * resolved).
 * withoutComments: The text with its HTML comments (and with css also the C-style ones) replaced by spaces, so every position stays.
 * It reads each part of the text once; an unfinished comment stays as it is.
 * inner: The source between an element's start and end tag, or null when the element was not closed.
 * staticText: That source as plain text without tags, or null when part of it is decided at run time.
 * childrenOf: The elements directly inside an element.
 * insideOf: Whether an element sits, at any depth, inside another one.
 * majorOf: The major version of a framework in the project that owns the file, or null when it is unknown.
 * projectPath: A path taken from the project's source, normalised with "/" separators, or null when it is empty,
 * absolute or leaves the project.
 * isDocument: True when the file holds a whole document: an <html> element or a doctype.
 */

export const attr = (el, name) => el.attrs.get(name)

export const mayHave = (el, name) => el.spread || el.attrs.has(name)

export function staticValue(el, name) {
  const a = el.attrs.get(name)
  if (!a || a.dynamic) return null
  return a.value
}

export function literal(a) {
  if (!a) return null
  if (!a.dynamic) return a.value
  const m = /^(?:"([^"]*)"|'([^']*)'|`([^`$]*)`|(-?\d+(?:\.\d+)?))$/.exec(a.value.trim())
  return m ? (m[1] ?? m[2] ?? m[3] ?? m[4]) : null
}

export function classTokens(el) {
  const a = el.attrs.get('class')
  if (!a) return []
  const v = a.dynamic ? (literal(a) ?? a.value.replace(/[`'"{}()[\]$:?,]/g, ' ')) : a.value
  return v.split(/\s+/).filter(Boolean)
}

export function withoutComments(text, { css = false } = {}) {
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

export function inner(ctx, el) {
  if (el.contentStart === undefined || !el.end) return null
  const close = ctx.text.lastIndexOf('</', el.end - 1)
  return close < el.contentStart ? null : ctx.text.slice(el.contentStart, close)
}

const EXPRESSION = { html: /\{\{|\{%|<\?|<%/, vue: /\{\{/, angular: /\{\{|@\w+\s*[({]/ }
const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }

const codePoint = (n) => (n <= 0x10ffff ? String.fromCodePoint(n) : '\uFFFD')

export function staticText(ctx, el) {
  const source = inner(ctx, el)
  if (source === null || (EXPRESSION[ctx.kind] || /\{/).test(source)) return null
  return withoutComments(source)
    .replace(/<\/?[A-Za-z][^>]*>/g, ' ')
    .replace(/&(#\d+|\w+);/g, (all, name) => (name[0] === '#' ? codePoint(Number(name.slice(1))) : (ENTITIES[name] ?? all)))
    .replace(/\s+/g, ' ')
    .trim()
}

export const childrenOf = (ctx, el) => ctx.elements().filter((e) => e.parent === el)

export function insideOf(el, outer) {
  for (let p = el.parent; p; p = p.parent) if (p === outer) return true
  return false
}

export function majorOf(ctx, name) {
  const own = (ctx.profile?.projects || [])
    .filter((p) => name in (p.frameworks || {}) && (p.path === '.' || ctx.file.startsWith(`${p.path}/`)))
    .sort((a, b) => b.path.length - a.path.length)[0]
  const m = /^\d+/.exec(own?.frameworks[name] || '')
  return m ? Number(m[0]) : null
}

export const isDocument = (ctx) => ctx.doctype || ctx.elements('html').length > 0

export function projectPath(value) {
  if (!value || /^\/|^[A-Za-z]:|[\\\0]/.test(value)) return null
  const parts = []
  for (const part of value.split('/')) {
    if (!part || part === '.') continue
    if (part !== '..') parts.push(part)
    else if (parts.pop() === undefined) return null
  }
  return parts.join('/') || null
}
