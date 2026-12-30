/*
 * ui/bits-child-props: in a Svelte file that imports bits-ui, reports a `child` snippet whose body never uses the
 * props it is given: it does not name them, or it names them and neither spreads nor passes them on.
 */
export default {
  check(ctx) {
    if (!/from\s+["']bits-ui["']/.test(ctx.text)) return
    for (const m of ctx.text.matchAll(/\{#snippet\s+child\s*\(([^)]*)\)\s*\}/g)) {
      const start = m.index + m[0].length
      const end = ctx.text.indexOf('{/snippet}', start)
      if (end === -1) continue
      const param = m[1].trim()
      const named = /\bprops\s*:\s*(\w+)/.exec(param)?.[1] || (/\bprops\b/.test(param) ? 'props' : /^\w+$/.test(param) ? param : null)
      if (named && new RegExp(`\\b${named}\\b`).test(ctx.text.slice(start, end))) continue
      ctx.report(ctx.lineOf(m.index), 'This child snippet does not use its props, so the part has no handlers and no ARIA; spread {...props} on its element.')
    }
  }
}
