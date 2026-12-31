/*
 * native/pressable-name: reports a Pressable or Touchable whose content is only icons and images and that has no
 * accessibilityLabel or aria-label. An image with alt or a label gives the name. Content with an expression, or with a component
 * whose name does not say that it is an icon or an image, is skipped, because text may come from there.
 */
import { inner, insideOf, mayHave } from '../../../engine/helpers.mjs'

const PRESSABLE = /^(?:Pressable|Touchable(?:Opacity|Highlight|WithoutFeedback|NativeFeedback))$/
const PICTURE =
  /(?:Icon|Image|Svg|Logo|Avatar)$|^(?:Icon|View|Animated\.View|Ionicons|Feather|Entypo|AntDesign|FontAwesome\d?|Material(?:Community)?Icons|SymbolView|Path|Circle|Rect|G)$/
const NAMES = ['accessibilitylabel', 'aria-label', 'accessibilitylabelledby', 'aria-labelledby']

export default {
  check(ctx) {
    const all = ctx.elements()
    for (const el of all) {
      if (!el.component || !PRESSABLE.test(el.rawName) || NAMES.some((n) => mayHave(el, n))) continue
      const source = inner(ctx, el)
      if (!source || /\{/.test(source.replace(/=\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\}/g, ''))) continue
      const parts = all.filter((e) => insideOf(e, el))
      if (!parts.length || parts.some((e) => !PICTURE.test(e.rawName) || [...NAMES, 'alt'].some((n) => mayHave(e, n)))) continue
      ctx.report(el, `This <${el.rawName}> shows only a picture; add accessibilityLabel with the action.`)
    }
  }
}
