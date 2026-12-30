/*
 * css/keyframes-typo: a project-level check. Reports an animation name that no @keyframes of the project defines
 * when a defined name is one or two letters away. Names without a near match are left alone: they may come from a
 * package or a CSS-in-JS library.
 */
import { styleSources } from '../design-tokens/styles.mjs'
import { distance } from '../token-typo/check.mjs'

const WORDS =
  /^(?:none|initial|inherit|unset|revert|revert-layer|infinite|normal|reverse|alternate|alternate-reverse|forwards|backwards|both|running|paused|linear|ease|ease-in|ease-out|ease-in-out|step-start|step-end|auto|replace|add|accumulate)$/

export default {
  check(ctx) {
    const sources = styleSources(ctx)
    const names = new Set()
    for (const src of sources)
      for (const b of src.blocks) {
        const m = /^@(?:-webkit-)?keyframes\s+["']?([\w-]+)/.exec(b.prelude)
        if (m) names.add(m[1])
      }
    if (!names.size) return
    for (const src of sources)
      for (const b of src.blocks)
        for (const d of b.decls) {
          if (d.prop !== 'animation' && d.prop !== 'animation-name') continue
          const plain = d.value.replace(/[\w-]+\([^()]*(?:\([^()]*\)[^()]*)*\)/g, ' ')
          for (const word of plain.split(/[\s,]+/)) {
            if (!/^-?[A-Za-z_][\w-]*$/.test(word) || word.startsWith('--') || WORDS.test(word) || names.has(word) || word.length < 5) continue
            const near = [...names].find((n) => distance(n, word) <= (word.length < 8 ? 1 : 2) && n.replace(/\d+/g, '') !== word.replace(/\d+/g, ''))
            if (near) ctx.report({ file: src.file, line: d.line }, `No @keyframes is called "${word}"; did you mean "${near}"?`)
          }
        }
  }
}
