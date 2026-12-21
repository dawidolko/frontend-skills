/*
 * css/closed-overlay-display: in CSS, reports a display value other than none on a selector whose last part is the
 * dialog element or a [popover] attribute with no open state in the selector. A file that hides the closed state
 * itself (dialog:not([open]) { display: none }) is accepted. In markup, reports a bare Tailwind display class (flex,
 * grid, block...) on a <dialog> or an element with popover; an element with an open attribute or a spread is skipped.
 */
import { fullSelector } from '../../../engine/parse/css.mjs'
import { classTokens } from '../../../engine/helpers.mjs'

const OPEN = /\[open\]|:open\b|:modal\b|:popover-open\b/
const HIDES = /:not\(\s*(?:\[open\]|:open|:popover-open)\s*\)/
const KEEPS = /^(none|revert|revert-layer|inherit)$|var\(|[#$@]/
const TW_DISPLAY = /^(flex|grid|block|inline-flex|inline-grid|inline-block|contents|table)$/

/* The part of a selector after its last combinator, ignoring combinators inside brackets. */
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

export default {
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
