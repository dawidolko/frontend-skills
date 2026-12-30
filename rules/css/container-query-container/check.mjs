/*
 * css/container-query-container: a project-level check. Collects every container the project declares (container-type,
 * the container shorthand, container-name, Tailwind's @container classes, containerType in scripts) and reports the
 * first size query of a file when there is no container at all, and a query whose container name nobody declares.
 * style() and scroll-state() queries, which need no container-type for size, and names built by a preprocessor
 * are skipped.
 */
import { styleSources } from '../design-tokens/styles.mjs'

const SIZE = /\(\s*(?:not\s*\(\s*)?[^()]*\b(?:width|height|inline-size|block-size|aspect-ratio|orientation)\b/
const NAMED = /^@container\s+(?!(?:not|style|scroll-state)\b)([-\w]+)\s*\(/
const DYNAMIC = /[#$@]|var\(/

export default {
  check(ctx) {
    const names = new Set()
    const queries = []
    let containers = false
    let anyName = false
    for (const src of styleSources(ctx))
      for (const b of src.blocks) {
        if (b.atRule === 'container' && !DYNAMIC.test(b.prelude.slice(1))) queries.push({ file: src.file, line: b.line, prelude: b.prelude })
        for (const d of b.decls) {
          if (d.prop === 'container-type' && d.value !== 'normal') containers = true
          else if (d.prop === 'container') {
            const [name, type] = d.value.split('/').map((s) => s.trim())
            if (type && type !== 'normal') containers = true
            if (DYNAMIC.test(d.value)) anyName = containers = true
            for (const n of name.split(/\s+/)) names.add(n)
          } else if (d.prop === 'container-name') {
            if (DYNAMIC.test(d.value)) anyName = true
            for (const n of d.value.split(/\s+/)) names.add(n)
          }
        }
      }
    const sized = queries.filter((q) => SIZE.test(q.prelude))
    if (!sized.length) return
    for (const f of ctx.files) {
      if (!['jsx', 'ts', 'vue', 'svelte', 'astro', 'html', 'angular'].includes(f.kind)) continue
      const text = ctx.read(f.path)
      for (const m of text.matchAll(/(?<![-\w])@container(?:-size)?(?:\/([-\w]+))?(?=[\s"'`])(?!\s*(?:[-\w]+\s*)?\()/g)) {
        containers = true
        if (m[1]) names.add(m[1])
      }
      if (/\bcontainer(?:Type|Name)?\s*:\s*['"`]|\bcontainer-(?:type|name)\b/.test(text) && !/<style/.test(text)) containers = anyName = true
    }
    const seen = new Set()
    for (const q of sized) {
      const name = NAMED.exec(q.prelude)?.[1]
      if (!containers) {
        if (seen.has(q.file)) continue
        seen.add(q.file)
        ctx.report(
          q,
          'No element of the project is a query container, so this never applies; add container-type: inline-size to the parent of what it changes.'
        )
      } else if (name && !anyName && !names.has(name))
        ctx.report(q, `No container is named "${name}"; declare container: ${name} / inline-size on the ancestor or fix the name.`)
    }
  }
}
