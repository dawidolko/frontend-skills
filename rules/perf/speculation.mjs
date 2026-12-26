/*
 * Shared by the two speculation rule checks: finds <script type="speculationrules"> elements, parses their JSON, and
 * decides whether a document rule ("where") matches a link of the project. A condition it cannot decide from the
 * source (selector_matches) gives undefined, and the checks then stay silent.
 * speculationScripts: The speculation scripts among elements of one file: [{ el, src, data, error }];
 * template expressions are skipped.
 * patternTest: A URL pattern ("/shop/*", "/*\\?*add-to-cart=*") as a test on path and query; undefined when
 * it is not understood. "(^|&)" is written against the query alone, so here "^" means "right after the
 * question mark".
 * whereMatches: Whether a "where" condition matches a root-relative href: true, false or undefined when it
 * cannot be known.
 */
import { literal } from '../../engine/helpers.mjs'

export function speculationScripts(elements, text) {
  const out = []
  for (const el of elements) {
    if ((literal(el.attrs.get('type')) || '').toLowerCase() !== 'speculationrules') continue
    if (el.attrs.has('src')) {
      out.push({ el, src: true })
      continue
    }
    if (el.end === undefined) continue
    const open = text.indexOf('>', el.index)
    const close = text.lastIndexOf('<', el.end - 1)
    if (open === -1 || close <= open) continue
    const body = text.slice(open + 1, close).trim()
    if (!body || /\{\{|\{%|<%|<\?|\$\{|\{@html/.test(body) || /^\{\s*[A-Za-z_$]/.test(body)) continue
    try {
      out.push({ el, data: JSON.parse(body) })
    } catch (err) {
      out.push({ el, error: err.message.split('\n')[0] })
    }
  }
  return out
}

function patternTest(pattern) {
  if (typeof pattern !== 'string' || !pattern.startsWith('/')) return undefined
  const source = pattern
    .replace(/[.$]/g, '\\$&')
    .replace(/\((\?:)?\^\|/g, '((?<=\\?)|')
    .replace(/:[A-Za-z_]\w*/g, '[^/]+')
    .replace(/\*/g, '.*')
  try {
    const re = new RegExp(`^${source}$`)
    const query = pattern.includes('?')
    return (href) => re.test(query ? href : href.split('?')[0])
  } catch {
    return undefined
  }
}

export function whereMatches(where, href) {
  if (!where || typeof where !== 'object') return undefined
  if (where.and) {
    const all = [where.and].flat().map((w) => whereMatches(w, href))
    return all.includes(false) ? false : all.includes(undefined) ? undefined : true
  }
  if (where.or) {
    const all = [where.or].flat().map((w) => whereMatches(w, href))
    return all.includes(true) ? true : all.includes(undefined) ? undefined : false
  }
  if (where.not) {
    const inner = whereMatches(where.not, href)
    return inner === undefined ? undefined : !inner
  }
  if (where.href_matches === undefined) return undefined
  const all = [where.href_matches].flat().map((p) => patternTest(p)?.(href))
  return all.includes(true) ? true : all.includes(undefined) ? undefined : false
}
