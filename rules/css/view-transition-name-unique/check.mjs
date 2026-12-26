/*
 * css/view-transition-name-unique: reports a fixed view-transition-name (a style attribute or a JSX style object) on
 * an element that is rendered in a loop: inside .map() or .flatMap() in JSX and Astro, under v-for in Vue, inside
 * {#each} in Svelte. Names built from data, none, auto and match-element are accepted.
 * loops: The parts of the file that run once per item: [start, end].
 */
import { blank, closing } from '../../js/source.mjs'

const FIXED = /(?:viewTransitionName|["']?view-transition-name["']?)\s*:\s*(["'`]?)([\w-]+)\1\s*(?=[;,}"']|$)/
const FREE = /^(none|auto|match-element|inherit|initial|unset|revert|revert-layer)$/

function loops(ctx) {
  const out = []
  if (ctx.kind === 'svelte') {
    const open = []
    for (const m of ctx.text.matchAll(/\{#each\b|\{\/each\}/g)) {
      if (m[0] === '{/each}') out.push([open.pop() ?? m.index, m.index])
      else open.push(m.index)
    }
  } else if (ctx.kind !== 'vue') {
    const code = blank(ctx.text)
    for (const m of code.matchAll(/\.(?:map|flatMap)\s*\(/g)) {
      const end = closing(code, m.index + m[0].length - 1)
      if (end !== -1) out.push([m.index, end])
    }
  }
  return out
}

export default {
  check(ctx) {
    if (!/view-?transition-?name/i.test(ctx.text)) return
    const ranges = loops(ctx)
    for (const el of ctx.elements()) {
      const style = el.attrs.get('style')
      const m = style && FIXED.exec(style.value)
      if (!m || FREE.test(m[2]) || (style.dynamic && !m[1])) continue
      const repeated = ctx.kind === 'vue' ? [el, ...el.ancestors].some((x) => x.attrs?.has('v-for')) : ranges.some(([a, b]) => el.index > a && el.index < b)
      if (repeated)
        ctx.report(el, `Every item of the list gets view-transition-name "${m[2]}", so the browser skips the transition; build the name from the item's id.`)
    }
  }
}
