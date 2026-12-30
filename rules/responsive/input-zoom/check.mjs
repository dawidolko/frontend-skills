/*
 * responsive/input-zoom: reports a font-size below 16px (px, rem or pt, with the browser's default root size) on a
 * selector that ends in input, select or textarea. Checkboxes, radios, buttons and other inputs without text are
 * skipped, and so are rules inside a media query for a fine pointer, hover or a minimum width, which do not reach
 * phones.
 */
import { fullSelector } from '../../../engine/parse/css.mjs'

const FIELD = /(?:^|[\s>+~])(?:input|select|textarea)(?![\w-])[^\s>+~]*$/
const NO_TEXT = /\[type=["']?(?:checkbox|radio|range|color|file|button|submit|reset|image|hidden)/
const DESKTOP = /pointer:\s*fine|hover:\s*hover|min-width|width\s*>|@media[^{]*\bprint\b/

function px(value) {
  const m = /^(\d*\.?\d+)(px|rem|pt)$/.exec(value)
  return m ? Number(m[1]) * { px: 1, rem: 16, pt: 4 / 3 }[m[2]] : null
}

export default {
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
