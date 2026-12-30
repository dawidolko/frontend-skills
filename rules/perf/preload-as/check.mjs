/*
 * perf/preload-as: reports <link rel="preload"> without an as attribute, or with a static value that is not a
 * preload destination of the HTML standard.
 */
import { mayHave, staticValue } from '../../../engine/helpers.mjs'

const DESTINATIONS = new Set(['fetch', 'font', 'image', 'script', 'style', 'track', 'json', 'text'])

export default {
  check(ctx) {
    for (const el of ctx.elements('link')) {
      if (!(staticValue(el, 'rel') || '').toLowerCase().split(/\s+/).includes('preload')) continue
      if (!mayHave(el, 'as')) ctx.report(el, 'A preload without as is ignored or fetched twice; add as="image", "font", "script", "style" or "fetch".')
      else {
        const as = staticValue(el, 'as')
        if (as !== null && !DESTINATIONS.has(as.trim().toLowerCase()))
          ctx.report(el, `as="${as}" is not a preload destination, so the browser ignores this link.`)
      }
    }
  }
}
