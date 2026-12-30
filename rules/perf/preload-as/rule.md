---
id: perf/preload-as
title: A preload link names what it loads with a valid as value.
severity: moderate
check: static
applies:
  - html
  - astro
  - vue
  - svelte
  - jsx
  - angular
skill: fe-perf-delivery
since: 1.0.0
sources:
  - title: WHATWG HTML, link type preload
    url: https://html.spec.whatwg.org/multipage/links.html#link-type-preload
  - title: web.dev, Preload critical assets
    url: https://web.dev/articles/preload-critical-assets
---

## Why

The browser needs `as` to give the request its priority and headers and to match it with the later one. Without it, or with a value that does not exist, the preload is ignored or the file is fetched twice, so the hint costs time instead of saving it.

## Fix

Add the right value: `font`, `image`, `script`, `style` or `fetch`. For JavaScript modules use `rel="modulepreload"`. Remove preloads of files the browser finds in the HTML anyway.

## Examples

```html
<!-- bad -->
<link rel="preload" href="/hero.avif">
<!-- good -->
<link rel="preload" as="image" href="/hero.avif" fetchpriority="high">
```
