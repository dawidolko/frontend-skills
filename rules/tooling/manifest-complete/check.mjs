/*
 * tooling/manifest-complete: a project-level check. Follows each static <link rel="manifest"> to the file (next to
 * the page, or in public/ or static/) and reports invalid JSON and the members that installation needs. A manifest
 * that is generated, cannot be found or lies outside the project is skipped.
 */
import { projectPath } from '../../../engine/helpers.mjs'
import { parseMarkup } from '../../../engine/parse/markup.mjs'

const ROOTS = ['', 'public/', 'static/', 'src/', 'src/assets/']

export default {
  check(ctx) {
    const done = new Set()
    for (const f of ctx.files) {
      if (!['html', 'jsx', 'astro', 'vue', 'svelte'].includes(f.kind)) continue
      const text = ctx.read(f.path)
      if (!/rel=["']manifest["']/.test(text)) continue
      for (const el of parseMarkup(text, f.kind).elements) {
        const href = el.attrs.get('href')
        if (el.name !== 'link' || el.attrs.get('rel')?.value !== 'manifest' || !href || href.dynamic || /^(?:https?:)?\/\//.test(href.value)) continue
        const name = href.value.replace(/^%[\w.]+%\/?|^\{\{.*?\}\}|^\.?\//, '').replace(/[?#].*$/, '')
        const folder = f.path.includes('/') ? f.path.slice(0, f.path.lastIndexOf('/') + 1) : ''
        const base = folder.replace(/(?:^|\/)src\/.*$/, (m) => (m.startsWith('/') ? '/' : ''))
        const file = [folder + name, ...ROOTS.map((r) => base + r + name), ...ROOTS.map((r) => r + name)].map(projectPath).find((p) => p && ctx.read(p))
        if (!file || done.has(file)) continue
        done.add(file)
        let manifest
        try {
          manifest = JSON.parse(ctx.read(file))
        } catch {
          ctx.report({ file, line: 1 }, 'The manifest is not valid JSON, so the browser ignores it.')
          continue
        }
        const sizes = (manifest.icons || []).flatMap((i) => (i.sizes === 'any' ? ['192x192', '512x512'] : String(i.sizes || '').split(/\s+/)))
        const missing = [
          manifest.name || manifest.short_name ? null : 'name',
          manifest.start_url ? null : 'start_url',
          ['standalone', 'fullscreen', 'minimal-ui'].includes(manifest.display) || manifest.display_override
            ? null
            : 'display (standalone, minimal-ui or fullscreen)',
          sizes.includes('192x192') ? null : 'a 192x192 icon',
          sizes.includes('512x512') ? null : 'a 512x512 icon'
        ].filter(Boolean)
        if (missing.length) ctx.report({ file, line: 1 }, `Browsers will not offer to install this app: the manifest lacks ${missing.join(', ')}.`)
      }
    }
  }
}
