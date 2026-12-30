/*
 * a11y/zoom-not-blocked: reports a viewport meta tag with user-scalable=no/0 or maximum-scale below 2, and in
 * script files the same settings in a Next.js style viewport object (userScalable: false, maximumScale: 1).
 * What stays of the content is written back only when it is a plain viewport; anything else is left to a person.
 */
import { replaceAttr } from '../../../engine/fix.mjs'
import { staticValue } from '../../../engine/helpers.mjs'

export function blocksZoom(content) {
  const parts = Object.fromEntries(
    content
      .toLowerCase()
      .split(/[,;]/)
      .map((p) => p.split('=').map((x) => x.trim()))
      .filter((p) => p[0])
  )
  if (parts['user-scalable'] === 'no' || parts['user-scalable'] === '0') return 'user-scalable=no'
  const max = Number.parseFloat(parts['maximum-scale'])
  if (!Number.isNaN(max) && max < 2) return `maximum-scale=${parts['maximum-scale']}`
  return null
}

const PLAIN =
  /^(?:(?:width|height)=(?:device-width|device-height|\d{1,5})|(?:initial|minimum)-scale=\d{1,2}(?:\.\d{1,4})?|viewport-fit=(?:auto|contain|cover)|interactive-widget=(?:resizes-visual|resizes-content|overlays-content)|shrink-to-fit=(?:yes|no))$/

function fixOf(a) {
  const kept = a.value
    .split(/[,;]/)
    .map((p) =>
      p
        .trim()
        .toLowerCase()
        .replace(/\s*=\s*/, '=')
    )
    .filter((p) => p && !/^(user-scalable|maximum-scale)=/.test(p))
  return kept.length && kept.every((p) => PLAIN.test(p))
    ? { edits: [replaceAttr(a, 'content', kept.join(', '))] }
    : { suggest: 'take user-scalable and maximum-scale out of the content' }
}

export default {
  fix: 'edit',
  check(ctx) {
    for (const el of ctx.elements('meta')) {
      if ((staticValue(el, 'name') || '').toLowerCase() !== 'viewport') continue
      const content = staticValue(el, 'content') || ''
      const why = blocksZoom(content)
      if (why) ctx.report(el, `The viewport sets ${why}, which blocks zoom.`, fixOf(el.attrs.get('content')))
    }
    if (ctx.kind !== 'jsx') return
    const re = /\b(userScalable\s*:\s*false|maximumScale\s*:\s*(?:0?\.\d+|1(?:\.\d+)?)\b)/g
    for (const m of ctx.text.matchAll(re))
      ctx.report(ctx.lineOf(m.index), `The viewport export sets ${m[1].replace(/\s+/g, ' ')}, which blocks zoom.`, { suggest: 'remove this line' })
  }
}
