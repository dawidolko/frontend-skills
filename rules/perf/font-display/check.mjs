/*
 * perf/font-display: reports an @font-face block that has no font-display descriptor, and a Google Fonts
 * stylesheet URL (in a <link href> or a CSS @import) that has no display= parameter, since the CSS it returns then
 * sets no font-display either. A face with only local() sources downloads nothing, so it needs no descriptor.
 */
import { staticValue } from '../../../engine/helpers.mjs'

function intoBlock(ctx, block) {
  const first = block.decls[0]
  const lead = first ? /^\s*/.exec(ctx.text.slice(block.open, first.start))[0] : ' '
  return { start: block.open, end: block.open, text: `${lead}font-display: swap;` }
}

function localOnly(block) {
  const sources = block.decls.filter((d) => d.prop === 'src')
  return sources.length > 0 && sources.every((d) => /\blocal\(/i.test(d.value) && !/\burl\(/i.test(d.value))
}

function swap(ctx, from) {
  const at = ctx.text.indexOf('fonts.googleapis.com', from)
  const end = at < 0 ? -1 : at + /^[^'")\s>]*/.exec(ctx.text.slice(at))[0].length
  if (end < 0) return undefined
  const url = ctx.text.slice(at, end)
  return { edits: [{ start: end, end, text: `${url.includes('?') ? (url.includes('&amp;') ? '&amp;' : '&') : '?'}display=swap` }] }
}

export default {
  fix: 'edit',
  check(ctx) {
    for (const block of ctx.css())
      if (block.atRule === 'font-face' && !localOnly(block) && !block.decls.some((d) => d.prop === 'font-display'))
        ctx.report(block.line, '@font-face has no font-display; add font-display: swap.', { edits: [intoBlock(ctx, block)] })
    for (const el of ctx.elements('link')) {
      const href = staticValue(el, 'href') || ''
      if (/fonts\.googleapis\.com\/css/.test(href) && !/[?&]display=/.test(href))
        ctx.report(el, 'The Google Fonts URL has no display parameter; add &display=swap.', swap(ctx, el.attrs.get('href').start))
    }
    if (!['css', 'scss', 'less'].includes(ctx.kind)) return
    for (const m of ctx.text.matchAll(/@import\s+(?:url\(\s*)?(['"]?)([^'")\s]*fonts\.googleapis\.com[^'")\s]*)\1/g))
      if (!/[?&]display=/.test(m[2]))
        ctx.report(ctx.lineOf(m.index), 'The Google Fonts @import has no display parameter; add &display=swap.', swap(ctx, m.index))
  }
}
