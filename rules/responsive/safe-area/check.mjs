/*
 * responsive/safe-area: a project-level check. Reports the viewport-fit=cover of a page (a meta tag or a viewport
 * object in a script) when no file of the project reads a safe-area inset.
 */
export default {
  check(ctx) {
    let cover = null
    for (const f of ctx.files) {
      if (['image', 'svg', 'font'].includes(f.kind)) continue
      const text = ctx.read(f.path)
      if (/safe-area-(?:max-)?inset-|\b(?:p|m)[tblrxy]?-safe\b/.test(text)) return
      const at =
        cover || !['html', 'jsx', 'ts', 'vue', 'astro', 'svelte'].includes(f.kind)
          ? -1
          : text.search(/viewport-fit\s*=\s*cover|viewportFit\s*:\s*["']cover["']/)
      if (at !== -1) cover = { file: f.path, line: text.slice(0, at).split('\n').length }
    }
    if (cover) ctx.report(cover, 'viewport-fit=cover puts the page under the notch and the home indicator, and nothing uses env(safe-area-inset-*).')
  }
}
