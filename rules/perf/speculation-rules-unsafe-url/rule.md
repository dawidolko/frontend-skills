---
id: perf/speculation-rules-unsafe-url
title: Speculation rules leave out links that change something when they are fetched, such as sign out or add to cart.
severity: serious
check: static
applies:
  - project
skill: fe-page-transitions
since: 0.2.0
sources:
  - title: MDN, Speculation Rules API (unsafe speculative loading conditions)
    url: https://developer.mozilla.org/en-US/docs/Web/API/Speculation_Rules_API#unsafe_speculative_loading_conditions
  - title: developer.chrome.com, Prerender pages in Chrome
    url: https://developer.chrome.com/docs/web-platform/prerender-pages
---

## Why

A prefetch is a real request with the visitor's cookies. If a rule covers `/logout` or `?add-to-cart=12` and those links act on a plain GET, hovering a link can sign the person out or fill the basket before any click.

## Fix

Exclude them in the rule: `"and": [{ "href_matches": "/*" }, { "not": { "href_matches": "/logout" } }]`. Better still, make every action that changes something a `POST` from a button in a form, and keep links for pages.

## Examples

```html
<!-- bad: covers <a href="/logout"> -->
<script type="speculationrules">{ "prefetch": [{ "where": { "href_matches": "/*" }, "eagerness": "moderate" }] }</script>
<!-- good -->
<script type="speculationrules">
{ "prefetch": [{ "where": { "and": [{ "href_matches": "/*" }, { "not": { "href_matches": "/logout" } }] }, "eagerness": "moderate" }] }
</script>
```
