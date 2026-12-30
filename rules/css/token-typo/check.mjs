/*
 * css/token-typo: a project-level check. Reports var(--name) without a fallback when no file of the project writes
 * that name anywhere outside var(), while a name one or two letters away is defined. A name with no near match is
 * not reported, because it may come from a package or be set by a script that builds the name.
 */
import { styleSources } from '../design-tokens/styles.mjs'

const READ_KINDS = new Set(['css', 'scss', 'less', 'jsx', 'ts', 'vue', 'svelte', 'astro', 'html', 'angular'])

export function distance(a, b, max = 2) {
  if (Math.abs(a.length - b.length) > max) return max + 1
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    const row = [i]
    for (let j = 1; j <= b.length; j++) row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
    prev = row
  }
  return prev[b.length]
}

/* Not a typo: two steps of a scale (a different number), two families (--ast-x, --st-x), a longer name (--x-color, --x-colored). */
const sameButNumber = (a, b) => a.replace(/\d+/g, '#') === b.replace(/\d+/g, '#')
const family = (name) => name.split('-')[2]

export default {
  check(ctx) {
    const written = new Set()
    for (const f of ctx.files) {
      if (!READ_KINDS.has(f.kind)) continue
      for (const m of ctx.read(f.path).matchAll(/(var\(\s*)?(--[A-Za-z][\w-]*)/g)) if (!m[1]) written.add(m[2])
    }
    const defined = new Set()
    const sources = styleSources(ctx)
    for (const src of sources) for (const b of src.blocks) for (const d of b.decls) if (d.prop.startsWith('--')) defined.add(d.prop)
    for (const src of sources)
      for (const b of src.blocks)
        for (const d of b.decls)
          for (const m of d.value.matchAll(/var\(\s*(--[A-Za-z][\w-]*)\s*\)/g)) {
            const name = m[1]
            if (written.has(name) || defined.has(name.toLowerCase()) || name.length < 6) continue
            const near = [...defined].find(
              (n) =>
                !sameButNumber(n, name) &&
                family(n) === family(name) &&
                !n.startsWith(name) &&
                !name.startsWith(n) &&
                distance(n, name) <= (name.length < 10 ? 1 : 2)
            )
            if (near) ctx.report({ file: src.file, line: d.line }, `${name} is not defined anywhere; did you mean ${near}?`)
          }
  }
}
