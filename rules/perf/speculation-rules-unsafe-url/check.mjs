/*
 * perf/speculation-rules-unsafe-url: a project-level check. Collects the project's literal links that sign out or
 * change something on a GET (/logout, /sign-out, /wyloguj, ?add-to-cart=, ?logout), and reports a speculationrules
 * script whose prefetch or prerender rules cover one of them, by its list of urls or its "where" condition.
 * Conditions on selectors cannot be decided from the source and are left alone.
 */
import { literal } from '../../../engine/helpers.mjs'
import { parseMarkup } from '../../../engine/parse/markup.mjs'
import { speculationScripts, whereMatches } from '../speculation.mjs'

const MARKUP = ['html', 'angular', 'vue', 'svelte', 'astro', 'jsx']
const UNSAFE = /\/(?:log-?out|sign-?out|log-?off|wyloguj)(?![\w-])|[?&](?:add-to-cart|add_to_cart|logout)\b/i

export default {
  check(ctx) {
    const scripts = []
    const unsafe = []
    for (const f of ctx.files) {
      if (!MARKUP.includes(f.kind)) continue
      const text = ctx.read(f.path)
      const rules = text.includes('speculationrules')
      if (!rules && !UNSAFE.test(text)) continue
      const { elements } = parseMarkup(text, f.kind)
      if (rules)
        for (const s of speculationScripts(
          elements.filter((e) => e.name === 'script'),
          text
        ))
          if (s.data) scripts.push({ ...s, file: f.path })
      for (const el of elements) {
        const href = literal(el.attrs.get('href')) ?? literal(el.attrs.get('to'))
        if (href?.startsWith('/') && UNSAFE.test(href)) unsafe.push({ href, at: `${f.path}:${el.line}` })
      }
    }
    for (const s of scripts)
      for (const action of ['prefetch', 'prerender']) {
        const rules = Array.isArray(s.data?.[action]) ? s.data[action] : []
        const hit = unsafe.find((u) => rules.some((r) => (Array.isArray(r?.urls) && r.urls.includes(u.href)) || whereMatches(r?.where, u.href) === true))
        if (!hit) continue
        ctx.report(
          { file: s.file, line: s.el.line },
          `The ${action} rule covers ${hit.href} (linked in ${hit.at}), so the browser may request it before anyone clicks; exclude it with "not".`
        )
        break
      }
  }
}
