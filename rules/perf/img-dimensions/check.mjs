/*
 * perf/img-dimensions: reports an <img> without both width and height. Elements with a spread, an inline style or
 * a class that sets an aspect ratio (aspect-*, aspect-ratio) are skipped.
 */
import { insertAttr } from '../../../engine/fix.mjs'
import { classTokens, literal, mayHave, staticValue } from '../../../engine/helpers.mjs'

function fixOf(ctx, el) {
  const size = ctx.imageSize(literal(el.attrs.get('src')))
  if (!size) return undefined
  const text = `width="${size.width}" height="${size.height}"`
  if (el.attrs.has('width') || el.attrs.has('height')) return { suggest: `${text} (the size of the file)` }
  return ctx.imagesKeepRatio()
    ? { edits: [insertAttr(el, text)] }
    : { suggest: `${text}, with img { max-width: 100%; height: auto } in the styles so that it keeps its shape` }
}

export default {
  fix: 'edit',
  check(ctx) {
    for (const el of ctx.elements('img')) {
      if (el.spread || (mayHave(el, 'width') && mayHave(el, 'height'))) continue
      if (/aspect-ratio/.test(staticValue(el, 'style') || '') || classTokens(el).some((c) => /(^|:)aspect-/.test(c))) continue
      ctx.report(el, '<img> has no width and height, so it shifts the layout when it loads.', fixOf(ctx, el))
    }
  }
}
