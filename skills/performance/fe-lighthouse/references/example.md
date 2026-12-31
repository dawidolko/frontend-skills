# Worked example: from a report to a repair

The task: "Lighthouse says 61. Make it 100."

## Bad

```js
module.exports = {
  ci: {
    collect: { url: ['http://localhost:5173/'], numberOfRuns: 1 },
    assert: { assertions: { 'categories:performance': ['error', { minScore: 1 }] } }
  }
}
```

The audit finds nothing here, because no script can judge it. A person or the agent checks `perf/lighthouse-ci`, `perf/field-data-p75`.

## Good

```js
module.exports = {
  ci: {
    collect: { staticDistDir: './dist', url: ['/', '/products/bowl'], numberOfRuns: 3 },
    assert: {
      assertions: {
        'categories:accessibility': ['error', { minScore: 1 }],
        'largest-contentful-paint': ['warn', { maxNumericValue: 2500 }],
        'cumulative-layout-shift': ['error', { maxNumericValue: 0.1 }]
      }
    }
  }
}
```

## Why

- The development server sends unpacked code. Its numbers say nothing about the page people get.
- One run differs from the next. The middle of three is steadier.
- The number at the top is a mix. What can be repaired is a single measure: which element is the largest, and what holds it up.
- The accessibility part of Lighthouse checks only some of the rules. 100 there is a start.

## Checklist

- [ ] `npx lhci autorun` ran on the built site, and the report of the middle run was read.
- [ ] For each repair: which measure should change, and did it?
- [ ] The numbers of real visitors (CrUX or your own) were looked at before the work.
- [ ] The console has no error during the run.
