---
id: perf/inp-not-fid
title: Responsiveness is measured with INP (onINP); First Input Delay is retired and web-vitals 5 no longer exports onFID.
severity: moderate
check: static
applies:
  - jsx
  - html
  - vue
  - svelte
  - astro
skill: fe-core-web-vitals
since: 0.2.0
sources:
  - title: web.dev, Interaction to Next Paint becomes a Core Web Vital
    url: https://web.dev/blog/inp-cwv-march-12
  - title: web-vitals, upgrading to v5
    url: https://github.com/GoogleChrome/web-vitals/blob/main/docs/upgrading-to-v5.md
  - title: web.dev, Interaction to Next Paint (INP)
    url: https://web.dev/articles/inp
---

## Why

First Input Delay measured only the wait before the first event handler started. Interaction to Next Paint replaced it as a Core Web Vital in March 2024 and looks at whole interactions during the entire visit. Old starter code still imports `getFID` or `onFID`: with web-vitals 5 the import fails, and with an older version you chart a number nobody uses.

## Fix

Import `onINP` (with `onLCP` and `onCLS`) from `web-vitals`, and aim for 200 ms or less at the 75th percentile. The attribution build (`web-vitals/attribution`) names the element and the slow part of the interaction.

## Examples

```js
// bad
import { onCLS, onFID, onLCP } from 'web-vitals'
// good
import { onCLS, onINP, onLCP } from 'web-vitals'
```
