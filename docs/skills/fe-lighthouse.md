<!-- Written by tools/docs.mjs from skills/performance/fe-lighthouse/SKILL.md. Change the skill, not this page. -->

# Lighthouse and PageSpeed (`fe-lighthouse`)

Runs and reads Lighthouse 13 for performance, accessibility, best practices and SEO - locally, in Chrome DevTools, PageSpeed Insights and CI with Lighthouse CI - and turns the report into fixes without chasing the score. Use when asked to run Lighthouse or PageSpeed, set up performance budgets or a CI gate, explain a score or an insight, or "get the page to green".

| | |
| --- | --- |
| Area | Performance |
| Installed when the project has | any front end |
| Loaded for files like | `**/lighthouserc*` `**/.lighthouserc*` `**/*.html` |
| Size (estimated tokens) | 82 always, 865 when used, 402 and 1485 for the reference |
| Source | [SKILL.md](../../skills/performance/fe-lighthouse/SKILL.md), [example.md](../../skills/performance/fe-lighthouse/references/example.md), [lighthouse.md](../../skills/performance/fe-lighthouse/references/lighthouse.md) |

## What it tells the agent

- The performance score weights TBT 30, LCP 25, CLS 25, FCP 10, Speed Index 10; fix the heaviest failing metric first.
- Run the mobile preset (the default) and `--preset=desktop` separately; report which one.
- Run at least three times and use the median; never gate CI on one run or on 100 (perf/lighthouse-ci).
- A lab score is not a Core Web Vitals result; vitals come from field data at p75 (perf/field-data-p75).
- Lighthouse 13 shows insights (LCP discovery, layout shift culprits, render blocking, third parties) instead of the old opportunities; read them for causes (perf/lcp-image, perf/layout-shift, perf/code-split).
- Accessibility 100 means no automated audit failed, not that the page is accessible; do the manual checks.
- Keep the console free of errors and deprecated APIs (tooling/console-clean).
- Test production builds on a quiet machine in a clean profile (no extensions), not the dev server.
- Never optimise for the score by hiding content from Lighthouse or detecting its user agent.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`perf/lighthouse-ci`](../../rules/perf/lighthouse-ci/rule.md) | minor | a person | Lighthouse in CI runs each URL several times, asserts on metrics and categories with realistic thresholds, and never demands a perfect 100. |
| [`perf/field-data-p75`](../../rules/perf/field-data-p75/rule.md) | minor | a person | Claims about Core Web Vitals come from field data at the 75th percentile, not from a Lighthouse score. |
| [`tooling/console-clean`](../../rules/tooling/console-clean/rule.md) | minor | audit --url | Pages log no errors and use no deprecated browser APIs, as seen in the console on load and in the main flows. |
| [`perf/lcp-image`](../../rules/perf/lcp-image/rule.md) | moderate | audit --url | The LCP image is in the initial HTML, not lazy, and has fetchpriority="high"; a CSS background LCP image is preloaded. |
| [`perf/layout-shift`](../../rules/perf/layout-shift/rule.md) | moderate | audit --url | Nothing moves after it appears - space is reserved for images, embeds, ads and late content (CLS 0.1 or less). |
| [`perf/code-split`](../../rules/perf/code-split/rule.md) | moderate | audit --url | JavaScript is split by route, and features that most visits do not use load on demand with dynamic import(). |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-lighthouse
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-lighthouse/)
