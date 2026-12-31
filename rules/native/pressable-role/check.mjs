/*
 * native/pressable-role: reports a Pressable or Touchable with onPress that has neither role nor accessibilityRole. One
 * that is taken out of the accessibility tree (accessible={false}, aria-hidden) or takes a spread is skipped.
 */
import { mayHave } from '../../../engine/helpers.mjs'

const PRESSABLE = /^(?:Pressable|Touchable(?:Opacity|Highlight|WithoutFeedback|NativeFeedback))$/

export default {
  check(ctx) {
    for (const el of ctx.elements()) {
      if (!el.component || !PRESSABLE.test(el.rawName) || !el.attrs.has('onpress')) continue
      if (['role', 'accessibilityrole', 'aria-hidden'].some((n) => mayHave(el, n)) || el.attrs.get('accessible')?.value === 'false') continue
      ctx.report(el, `This <${el.rawName}> has no role; add role="button", or "link" when it navigates.`)
    }
  }
}
