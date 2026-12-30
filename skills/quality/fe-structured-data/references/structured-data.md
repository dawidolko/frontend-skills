# Structured data reference

Depth for `fe-structured-data`. The required properties were read in the Google Search Central documentation on 2026-12-30; other search engines read the same vocabulary.

## Type and required properties [seo/jsonld-required]

| Page | Type | Required |
| --- | --- | --- |
| Article, blog post | `Article`, `NewsArticle`, `BlogPosting` | none; recommended: `headline`, `image`, `datePublished`, `dateModified`, `author` with `name` and `url` |
| Below the top level | `BreadcrumbList` | `itemListElement` with `position`, `name`, `item` (the last one may omit `item`) |
| Product | `Product` | `name` and one of `offers`, `review`, `aggregateRating` |
| Event | `Event` | `name`, `startDate`, `location` with `address` |
| Shop, office, practice | `LocalBusiness` or a subtype | `name`, `address` |
| App, tool | `SoftwareApplication` | `name`, `offers.price`, and `aggregateRating` or `review` |
| Video | `VideoObject` | `name`, `thumbnailUrl`, `uploadDate` |
| Job | `JobPosting` | `title`, `description`, `datePosted`, `hiringOrganization`, `jobLocation` |
| Recipe | `Recipe` | `name`, `image` |
| Question answered by users | `QAPage` | `mainEntity` with the question and its answers |
| Course | `Course` | `name`, `description` |

An app without real ratings may still carry `SoftwareApplication` as a description; it will not get a rich result, and that is the honest state.

## Product

```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "@id": "https://example.com/tents/ridge-2#product",
  "name": "Ridge 2",
  "image": ["https://example.com/img/ridge-2.jpg"],
  "brand": { "@type": "Brand", "name": "Ridge" },
  "offers": {
    "@type": "Offer",
    "url": "https://example.com/tents/ridge-2",
    "price": 289,
    "priceCurrency": "EUR",
    "availability": "https://schema.org/InStock"
  }
}
```

## Breadcrumbs

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Tents", "item": "https://example.com/tents" },
    { "@type": "ListItem", "position": 2, "name": "Ridge 2" }
  ]
}
```

## One graph for the home page

```json
{
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://example.com/#org", "name": "Trail Shop", "url": "https://example.com/", "logo": "https://example.com/logo.png" },
    { "@type": "WebSite", "@id": "https://example.com/#site", "url": "https://example.com/", "name": "Trail Shop", "publisher": { "@id": "https://example.com/#org" } }
  ]
}
```

The `name` of `WebSite` helps search engines to show the right site name.

## Safe output

```js
export const jsonLd = (data) => JSON.stringify(data).replace(/</g, '\\u003c')
```

| Framework | Write |
| --- | --- |
| React, Next.js | `<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(data) }} />` in the page component |
| Vue, Nuxt | `useHead({ script: [{ type: 'application/ld+json', innerHTML: jsonLd(data) }] })` |
| SvelteKit | ``{@html `<script type="application/ld+json">${jsonLd(data)}</script>`}`` in `<svelte:head>` |
| Astro | `<script type="application/ld+json" is:inline set:html={jsonLd(data)} />` |

This is one of the few places where raw HTML is right, because the helper escapes the only dangerous sign.

## Common mistakes

| Mistake | Better |
| --- | --- |
| `"price": "€289"` | `"price": 289, "priceCurrency": "EUR"` |
| `"startDate": "12 May"` | `"2027-05-12T19:00:00+02:00"` |
| Rating typed by hand | real reviews that stand on the page, or none |
| The same `Product` on a list and on each page | `ItemList` with links on the list |
| Markup added by a script after loading | in the HTML from the server |
| FAQ markup on every page for a bigger result | write the answers for people; the display is limited or gone |

## Sources

- Google Search Central, Introduction to structured data: https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data
- Google Search Central, General guidelines: https://developers.google.com/search/docs/appearance/structured-data/sd-policies
- Google Search Central, Supported features: https://developers.google.com/search/docs/appearance/structured-data/search-gallery
- Schema.org: https://schema.org/docs/gs.html
- W3C, JSON-LD 1.1: https://www.w3.org/TR/json-ld11/
