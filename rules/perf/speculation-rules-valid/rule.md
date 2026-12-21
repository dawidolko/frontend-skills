---
id: perf/speculation-rules-valid
title: A speculationrules script holds valid JSON, each rule names its URLs or a where condition, and eagerness is a real value.
severity: moderate
check: static
applies:
  - html
  - vue
  - svelte
  - astro
  - angular
skill: fe-page-transitions
since: 0.2.0
sources:
  - title: MDN, script type="speculationrules"
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script/type/speculationrules
  - title: developer.chrome.com, Prerender pages in Chrome
    url: https://developer.chrome.com/docs/web-platform/prerender-pages
  - title: HTML Standard, speculation rules
    url: https://html.spec.whatwg.org/multipage/speculative-loading.html#speculation-rules
---

## Why

The browser reads the whole script as one JSON document. A comment, a trailing comma or a rule object where a list is expected makes it ignore every rule in it, and an unknown `eagerness` drops that rule. The page still works, so nobody notices that nothing is prefetched.

## Fix

Keep it to strict JSON: `prefetch` and `prerender` are lists of rules, each with `urls` or `where`, and `eagerness` is `immediate`, `eager`, `moderate` or `conservative`. The element takes no `src`; rules in a file are named by the `Speculation-Rules` response header. Browsers without the feature ignore the script.

## Examples

```html
<!-- bad: an object instead of a list, and an eagerness that does not exist -->
<script type="speculationrules">{ "prerender": { "where": { "href_matches": "/blog/*" }, "eagerness": "high" } }</script>
<!-- good -->
<script type="speculationrules">{ "prerender": [{ "where": { "href_matches": "/blog/*" }, "eagerness": "moderate" }] }</script>
```
