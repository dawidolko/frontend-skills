<!-- Written by tools/docs.mjs from skills/performance/fe-perf-budgets/SKILL.md. Change the skill, not this page. -->

# Performance budgets (`fe-perf-budgets`)

Turns speed into numbers a build can check - budgets for JavaScript, images, fonts, LCP, INP and CLS, size-limit and Lighthouse CI, field data with web-vitals, and what to do when a budget breaks. Use when setting performance goals, adding a CI check for bundle size, when a site becomes slower release by release, or before adding a large dependency.

| | |
| --- | --- |
| Area | Performance |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.html` `**/*.jsx` `**/*.tsx` `**/*.vue` `**/*.svelte` `**/*.astro` and more |
| Size (estimated tokens) | 76 always, 632 when used, 939 and 332 for the reference |
| Source | [SKILL.md](../../skills/performance/fe-perf-budgets/SKILL.md), [budgets.md](../../skills/performance/fe-perf-budgets/references/budgets.md), [example.md](../../skills/performance/fe-perf-budgets/references/example.md) |

## What it tells the agent

- A budget is a number, a place and a consequence; without a failing check it is a wish (perf/budget-in-ci).
- Budget what people feel (LCP, INP, CLS) and what causes it (kilobytes, requests, long tasks).
- Start from today's value and tighten; do not copy a number from an article.
- Count compressed bytes per route, not the sum of the project.
- Laboratory runs compare releases; the field says how it is for people. Look at the 75th percentile.
- Over budget means: remove, delay, or raise the number in a commit that says why.
- Test on the hardware of your visitors: a mid-range phone, a slow network.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`perf/budget-in-ci`](../../rules/perf/budget-in-ci/rule.md) | moderate | a person | The build fails when JavaScript, CSS or images grow past a written budget. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-perf-budgets
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-perf-budgets/)
