/*
 * a11y/contrast-literal: works out the WCAG 2 contrast of the text and background colours that one rule (or one
 * style attribute) sets together. A var() is followed only when this file defines that property exactly once with a
 * fixed colour. Large text (24px, or 18.66px and bold, set in the same rule) needs 3:1, other text 4.5:1. Disabled
 * controls are exempt in WCAG; backgrounds with an image or with alpha, and colours that cannot be read here, are
 * skipped.
 */
import { contrast, nearestPassing, parseColour } from '../../../engine/colour.mjs'
import { fullSelector } from '../../../engine/parse/css.mjs'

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

export default {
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
