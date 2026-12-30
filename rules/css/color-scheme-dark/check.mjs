/*
 * css/color-scheme-dark: a project-level check. Reports the first prefers-color-scheme: dark block that sets colours
 * when no file of the project sets color-scheme: not in CSS, not in a meta tag, not in a script and not with a
 * Tailwind scheme-* class.
 */
import { styleSources } from '../design-tokens/styles.mjs'

const SETS_SCHEME = /(?<!prefers-)color-scheme\s*["']?\s*[:,=]|name=["']color-scheme["']|colorScheme|\bscheme-(?:dark|light|normal|only)/
const COLOURS = /^(?:color|background(?:-color)?|--.*)$/

export default {
  check(ctx) {
    let first = null
    for (const src of styleSources(ctx)) {
      if (SETS_SCHEME.test(src.text)) return
      if (first) continue
      const block = src.blocks.find(
        (b) => [b.prelude, ...b.parents].some((p) => /^@media.*prefers-color-scheme:\s*dark/.test(p)) && b.decls.some((d) => COLOURS.test(d.prop))
      )
      if (block) first = { file: src.file, line: block.line }
    }
    if (!first) return
    for (const f of ctx.files) if (['html', 'jsx', 'ts', 'vue', 'svelte', 'astro'].includes(f.kind) && SETS_SCHEME.test(ctx.read(f.path))) return
    ctx.report(first, 'This dark theme never sets color-scheme, so form controls and scrollbars stay light; add color-scheme: light dark to :root.')
  }
}
