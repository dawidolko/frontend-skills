# Performance budget reference

Depth for `fe-perf-budgets`. Checked 2026-12-30 with size-limit 14.3, Lighthouse CI 0.18, web-vitals 6.2.

## Thresholds of Core Web Vitals

| Metric | Good | Poor above | Mostly caused by |
| --- | --- | --- | --- |
| LCP | 2.5 s | 4 s | slow server, late image, blocking styles |
| INP | 200 ms | 500 ms | long scripts, large updates of the page |
| CLS | 0.1 | 0.25 | missing sizes, late fonts, inserted banners |

"Good" counts when at least 75 percent of visits reach it.

## Finding a number

1. Take today's median of each main route.
2. If it is good, the budget is today plus a small margin.
3. If it is not, the budget is today, and a dated goal stands beside it.
4. Convert time into weight where you can: at 1.6 Mbit/s, 100 kB take half a second before a line of it runs.

| Route | JavaScript (compressed) | Images above the fold | LCP in the laboratory |
| --- | --- | --- | --- |
| today | measured | measured | measured |
| budget | a little above today | the same | the same |

## size-limit

```json
{
  "scripts": { "size": "size-limit" },
  "size-limit": [
    { "name": "home", "path": "dist/assets/index-*.js", "limit": "90 kB" },
    { "name": "checkout", "path": "dist/assets/checkout-*.js", "limit": "60 kB" }
  ]
}
```

It needs a preset such as `@size-limit/file`. The numbers above are placeholders: put your own.

## Lighthouse CI

```js
module.exports = {
  ci: {
    collect: { staticDistDir: './dist', url: ['/index.html', '/product/index.html'], numberOfRuns: 5 },
    assert: {
      assertions: {
        'largest-contentful-paint': ['error', { maxNumericValue: 2500 }],
        'cumulative-layout-shift': ['error', { maxNumericValue: 0.1 }],
        'total-blocking-time': ['warn', { maxNumericValue: 200 }]
      }
    }
  }
}
```

A laboratory run has no INP, because nobody clicks; total blocking time is its stand-in. Shared CI machines vary: use the median of several runs and leave a margin.

## Field data

```js
import { onCLS, onINP, onLCP } from 'web-vitals/attribution'

const send = ({ name, value, rating, attribution }) =>
  navigator.sendBeacon('/vitals', JSON.stringify({ name, value, rating, path: location.pathname, target: attribution.interactionTarget ?? attribution.target }))
onCLS(send)
onINP(send)
onLCP(send)
```

Send the path without its query. Group by route and by device class; one slow route hides in an average.

## When the budget breaks

| Cause | First step |
| --- | --- |
| New dependency | is there a platform API or a smaller package? |
| Everything in the first script | `import()` at the route or on the click |
| Library for one page in the shared chunk | look at the analyser of your bundler |
| Server data in the script | keep it on the server |
| Large picture | right size, AVIF or WebP, `fetchpriority` only on the main one |
| Fonts | fewer cuts, a subset |
| Third party | delay it, or ask what it earns |

Details: `fe-core-web-vitals`, `fe-images`, `fe-fonts`, `fe-perf-delivery`.

## Sources

- web.dev, Web Vitals: https://web.dev/articles/vitals
- web.dev, Performance budgets 101: https://web.dev/articles/performance-budgets-101
- Lighthouse CI: https://github.com/GoogleChrome/lighthouse-ci/blob/main/docs/configuration.md
- size-limit: https://github.com/ai/size-limit
- web-vitals: https://github.com/GoogleChrome/web-vitals
