---
id: seo/jsonld-required
title: Structured data has the properties Google requires for its type.
severity: moderate
check: static
applies:
  - html
  - astro
  - vue
  - svelte
  - jsx
  - angular
skill: fe-structured-data
since: 1.0.0
sources:
  - title: Google Search Central, structured data features
    url: https://developers.google.com/search/docs/appearance/structured-data/search-gallery
  - title: Google Search Central, Product snippet
    url: https://developers.google.com/search/docs/appearance/structured-data/product-snippet
  - title: Google Search Central, Breadcrumb
    url: https://developers.google.com/search/docs/appearance/structured-data/breadcrumb
---

## Why

Markup with a missing required property is valid JSON-LD and still earns nothing: the page is not eligible for the rich result, and Search Console reports the item as invalid weeks later.

## Fix

Add the missing property from data that is visible on the page. If the page does not have it, remove the type; never fill in a rating, price or date that is not real.

## Examples

```html
<!-- bad: a product without an offer, a review or a rating -->
<script type="application/ld+json">{ "@context": "https://schema.org", "@type": "Product", "name": "Trail shoe" }</script>
<!-- good -->
<script type="application/ld+json">{ "@context": "https://schema.org", "@type": "Product", "name": "Trail shoe",
  "offers": { "@type": "Offer", "price": "89.00", "priceCurrency": "EUR" } }</script>
```
