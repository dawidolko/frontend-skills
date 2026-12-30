/*
 * design/emoji-icon: reports a button, a link or an element whose class says "icon" when its whole text is one or
 * more emoji. Emoji pickers and reactions (a component, class or label that says so) are content and are skipped.
 */
import { classTokens, staticText } from '../../../engine/helpers.mjs'

const ONLY_EMOJI = /^(?:\p{Extended_Pictographic}|\p{Emoji_Modifier}|\u200d|\ufe0f|\s)+$/u
const HAS_EMOJI = /\p{Emoji_Presentation}|\p{Extended_Pictographic}\ufe0f/u
const CONTENT = /emoji|reaction/i

export default {
  check(ctx) {
    for (const el of ctx.elements()) {
      if (
        el.component ||
        !(el.name === 'button' || (el.name === 'a' && el.attrs.has('href')) || classTokens(el).some((c) => /(?:^|[-_])icons?(?:$|[-_])/.test(c)))
      )
        continue
      const text = staticText(ctx, el)
      if (!text || !ONLY_EMOJI.test(text) || !HAS_EMOJI.test(text)) continue
      const around = [el, el.parent].filter(Boolean).map((e) => `${e.rawName} ${[...e.attrs.values()].map((a) => a.value).join(' ')}`)
      if (around.some((t) => CONTENT.test(t))) continue
      ctx.report(el, `${text} is used as an icon; it looks different on every system and is read out by its Unicode name.`)
    }
  }
}
