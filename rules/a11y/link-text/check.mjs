/*
 * a11y/link-text: reports a link whose whole text is a phrase that says nothing about the target, in English or
 * Polish. A link with an accessible name of its own (aria-label, aria-labelledby, title), a spread, or text that is
 * decided at run time is skipped; extra visually hidden text counts as text.
 */
import { staticText } from '../../../engine/helpers.mjs'

const EMPTY_WORDS = new Set(
  'click here|click this|here|this|this link|link|more|more info|more information|read more|learn more|see more|find out more|details|go|start|continue reading|kliknij|kliknij tutaj|tutaj|tu|więcej|czytaj więcej|dowiedz się więcej|zobacz więcej|szczegóły'.split(
    '|'
  )
)

export default {
  check(ctx) {
    for (const el of ctx.elements('a')) {
      if (!el.attrs.has('href') || el.spread || ['aria-label', 'aria-labelledby', 'title'].some((a) => el.attrs.has(a))) continue
      const text = staticText(ctx, el)
      if (text && EMPTY_WORDS.has(text.toLowerCase().replace(/[\s.…:!›»→>]+$/u, '')))
        ctx.report(el, `"${text}" does not say where the link goes; name the target.`)
    }
  }
}
