/*
 * seo/jsonld-required: reads literal JSON-LD and reports the main items (top level or in @graph) that lack a
 * property Google lists as required for the type. An item that is only a reference (an @id and nothing else), data
 * built at run time and types without required properties are skipped.
 */
import { inner, literal } from '../../../engine/helpers.mjs'

const REQUIRED = {
  BreadcrumbList: ['itemListElement'],
  Event: ['name', 'startDate', 'location'],
  JobPosting: ['title', 'description', 'datePosted', 'hiringOrganization', 'jobLocation|applicantLocationRequirements'],
  LocalBusiness: ['name', 'address'],
  Product: ['name', 'offers|review|aggregateRating'],
  QAPage: ['mainEntity'],
  Recipe: ['name', 'image'],
  SoftwareApplication: ['name', 'offers'],
  VideoObject: ['name', 'thumbnailUrl', 'uploadDate']
}

export default {
  check(ctx) {
    for (const el of ctx.elements('script')) {
      if ((literal(el.attrs.get('type')) || '').toLowerCase() !== 'application/ld+json') continue
      let data
      try {
        data = JSON.parse(inner(ctx, el) || '')
      } catch {
        continue
      }
      const items = [data].flat().flatMap((d) => (Array.isArray(d?.['@graph']) ? d['@graph'] : [d]))
      for (const item of items) {
        if (!item || typeof item !== 'object' || Object.keys(item).every((k) => k.startsWith('@'))) continue
        const type = [item['@type']].flat().find((t) => Object.hasOwn(REQUIRED, t))
        if (!type) continue
        const missing = REQUIRED[type].filter((p) => !p.split('|').some((k) => item[k] !== undefined && item[k] !== ''))
        if (missing.length)
          ctx.report(el, `${type} has no ${missing.map((p) => p.replaceAll('|', ' or ')).join(', ')}, which Google requires for a rich result.`)
      }
    }
  }
}
