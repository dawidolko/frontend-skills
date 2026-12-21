/*
 * a11y/scroll-padding-sticky: a project-level check. Finds the first page header or navigation bar that sticks to the
 * top (position: sticky or fixed with top: 0 on a selector named header, navbar, topbar or masthead, or a <header> or
 * <nav> with Tailwind's sticky or fixed and top-0) and reports it when nothing in the project sets scroll-padding or
 * scroll-margin. Sticky table headers, side bars and full-screen overlays are not page headers and are skipped.
 */
import { classTokens } from '../../../engine/helpers.mjs'
import { fullSelector } from '../../../engine/parse/css.mjs'
import { parseMarkup } from '../../../engine/parse/markup.mjs'
import { styleSources } from '../../css/design-tokens/styles.mjs'

const BAR = /(?:^|[.#_-])(?:header|navbar|nav-bar|topbar|top-bar|app-?bar|masthead)(?![\w-])|^nav(?![\w-])/i
const NOT_BAR = /table|thead|\bth\b|card|modal|dialog|drawer|side|panel|column|cell/i
const HANDLED = /scroll-(?:padding|margin)|scroll(?:Padding|Margin)|\bscroll-[pm][ty]?-/
const ZERO = /^0(?:px|rem)?(?:\s|$)|^env\(/

export default {
  check(ctx) {
    const sources = styleSources(ctx)
    if (sources.some((s) => HANDLED.test(s.text))) return
    const markup = ctx.files.filter((f) => ['html', 'jsx', 'vue', 'svelte', 'astro', 'angular'].includes(f.kind))
    if (markup.some((f) => HANDLED.test(ctx.read(f.path)))) return
    let first = null
    for (const src of sources) {
      for (const b of src.blocks) {
        if (b.atRule || b.parents.some((p) => /^@(?:media print|keyframes)/.test(p))) continue
        const get = (p) => b.decls.find((d) => d.prop === p)?.value
        const position = b.decls.find((d) => d.prop === 'position' && /^(?:sticky|fixed)$/.test(d.value))
        if (!position || !ZERO.test(get('top') ?? get('inset-block-start') ?? get('inset') ?? '')) continue
        if (get('bottom') !== undefined || get('inset-block-end') !== undefined || /^0(?:px)?$/.test(get('inset') ?? '')) continue
        if (/100(?:d|s|l)?vh|100%/.test(`${get('height')} ${get('min-height')} ${get('block-size')}`)) continue
        const selector = fullSelector(b)
        const last = selector
          .split(',')[0]
          .trim()
          .split(/[\s>+~]+/)
          .pop()
        if (!BAR.test(last) || NOT_BAR.test(selector)) continue
        first = { file: src.file, line: position.line, what: `${last} is ${position.value} at the top` }
        break
      }
      if (first) break
    }
    if (!first)
      for (const f of markup) {
        if (!/\b(?:sticky|fixed)\b/.test(ctx.read(f.path))) continue
        const el = parseMarkup(ctx.read(f.path), f.kind).elements.find((e) => {
          if (e.component || !['header', 'nav'].includes(e.name)) return false
          const cls = classTokens(e)
          return (
            cls.some((c) => c === 'sticky' || c === 'fixed') &&
            cls.some((c) => c === 'top-0' || c === 'inset-x-0') &&
            !cls.some((c) => /^(?:h-(?:screen|dvh|full)|bottom-0|inset-y-0)$/.test(c))
          )
        })
        if (el) {
          first = { file: f.path, line: el.line, what: `<${el.name}> sticks to the top` }
          break
        }
      }
    if (first)
      ctx.report(first, `${first.what} and nothing sets scroll-padding, so it can cover the focused element (WCAG 2.4.11); add scroll-padding-top on html.`)
  }
}
