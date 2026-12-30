/*
 * design/tiny-text: reports a font-size between 1px and 12px (px, rem or pt, with the browser's default root size).
 * Zero is the old trick against inline gaps and is skipped; so are print styles, sub and sup, and rules that hide
 * their text visually.
 */
import { fullSelector } from '../../../engine/parse/css.mjs'

function px(value) {
  const m = /^(\d*\.?\d+)(px|rem|pt)$/.exec(value)
  return m ? Number(m[1]) * { px: 1, rem: 16, pt: 4 / 3 }[m[2]] : null
}

export default {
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
