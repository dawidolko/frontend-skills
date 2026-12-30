/*
 * perf/iframe-lazy: reports an iframe of a well-known video or map host without loading="lazy". Other iframes are
 * left alone: a payment or sign-in frame may have to load at once.
 */
import { insertAttr } from '../../../engine/fix.mjs'
import { mayHave } from '../../../engine/helpers.mjs'

const HOSTS =
  /\b(?:youtube(?:-nocookie)?\.com\/embed|player\.vimeo\.com|google\.[a-z.]+\/maps|maps\.google\.|openstreetmap\.org\/export|dailymotion\.com\/embed|open\.spotify\.com\/embed|w\.soundcloud\.com\/player)/

export default {
  fix: 'edit',
  check(ctx) {
    for (const el of ctx.elements('iframe')) {
      const src = el.attrs.get('src')
      if (src && HOSTS.test(src.value) && !mayHave(el, 'loading'))
        ctx.report(el, 'This embed loads with the page; add loading="lazy", or create it when the person presses play.', {
          edits: [insertAttr(el, { loading: 'lazy' })]
        })
    }
  }
}
