/*
 * Edits that a check can propose with a finding, for `audit --fix`. A check passes them as the third argument of
 * ctx.report: { edits: [{ start, end, text }] } when one edit is right without knowing more, or { suggest: '…' } when a person
 * has to decide. Positions count in the text with LF line endings. Imports nothing from Node.js.
 * attribute: The only place where an attribute is written: a value always stands in double quotes, with every sign that could
 * end it or start an expression of a template (& " < > { }) as an entity. The value true gives the name alone.
 * insertAttr: Adds attributes ({ name: value }) right after the tag name. replaceAttr, removeAttr: Change or drop an existing one.
 * attrName: The spelling of an attribute for the file: React's camel case in JSX, the HTML name everywhere else.
 * applyEdits: { text, done, skipped }: edits that overlap an earlier one are left for the next run; the same edit twice
 * counts once.
 * diffOf: The change as lines of a unified diff, without the file header.
 */
const JSX_NAMES = {
  autocomplete: 'autoComplete',
  crossorigin: 'crossOrigin',
  tabindex: 'tabIndex',
  inputmode: 'inputMode',
  fetchpriority: 'fetchPriority'
}

export const attrName = (ctx, el, name) => (el.dialect === 'jsx' && !ctx.profile?.projects?.some((p) => p.frameworks?.solid) ? JSX_NAMES[name] || name : name)

const ENTITIES = { '&': '&amp;', '"': '&quot;', '<': '&lt;', '>': '&gt;', '{': '&#123;', '}': '&#125;' }

export const attribute = (name, value) => (value === true ? name : `${name}="${String(value).replace(/[&"<>{}]/g, (c) => ENTITIES[c])}"`)

export function insertAttr(el, values) {
  const at = el.index + 1 + el.rawName.length
  const text = Object.entries(values).map(([name, value]) => ` ${attribute(name, value)}`)
  return { start: at, end: at, text: text.join('') }
}

export const replaceAttr = (a, name, value) => ({ start: a.start, end: a.end, text: attribute(name, value) })

export function removeAttr(ctx, a) {
  let start = a.start
  while (/\s/.test(ctx.text[start - 1] || '')) start--
  return { start, end: a.end, text: '' }
}

export function applyEdits(text, groups) {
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

export function diffOf(text, edits, context = 2) {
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
