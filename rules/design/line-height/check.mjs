/*
 * design/line-height: reports a unitless line-height below 1.4 on body, p, article or main themselves (not on
 * a class or a descendant), where it becomes the line height of running text. The low value that reset stylesheets
 * put on html is left alone, because body usually replaces it.
 */
import { fullSelector } from '../../../engine/parse/css.mjs'

const RUNNING_TEXT = /^(?:body|p|article|main)$/

export default {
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
