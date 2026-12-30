/*
 * solid/for-over-map: reports .map() on a called signal or on props inside the content of an element when its
 * callback returns JSX. Arrays that are plain constants are not reactive and are skipped.
 */
import { closing, findInCode } from '../../js/source.mjs'
import { isSolid } from '../solid.mjs'

export default {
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
