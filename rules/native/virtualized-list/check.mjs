/*
 * native/virtualized-list: reports a vertical ScrollView whose content maps over data. A horizontal one, which usually
 * holds a few tabs or chips, is skipped, and so is a map over an array written in place.
 */
import { inner, mayHave } from '../../../engine/helpers.mjs'

export default {
  check(ctx) {
    for (const el of ctx.elements()) {
      if (!el.component || !/^(?:Animated\.)?ScrollView$/.test(el.rawName) || mayHave(el, 'horizontal')) continue
      if (/[\w)]\??\.map\(/.test(inner(ctx, el) || '')) ctx.report(el, 'This ScrollView renders the whole list at once; use FlatList.')
    }
  }
}
