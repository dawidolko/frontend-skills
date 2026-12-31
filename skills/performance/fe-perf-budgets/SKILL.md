---
name: fe-perf-budgets
description: Turns speed into numbers a build can check - budgets for JavaScript, images, fonts, LCP, INP and CLS, size-limit and Lighthouse CI, field data with web-vitals, and what to do when a budget breaks. Use when setting performance goals, adding a CI check for bundle size, when a site becomes slower release by release, or before adding a large dependency.
license: MIT
compatibility: Any agent that reads Agent Skills. The audit command needs Node.js 20 or newer.
metadata:
  title: Performance budgets
  area: performance
  lane: A
  requires: web
  globs: "**/*.html **/*.jsx **/*.tsx **/*.vue **/*.svelte **/*.astro **/*.css **/*.scss package.json"
  rules: "perf/budget-in-ci"
  version: 1.1.0
---

# Performance budgets

Read `.frontend-skills/profile.json` and `.frontend-skills/lessons.md` first when they exist; a confirmed lesson wins over this skill.

## Rules

- A budget is a number, a place and a consequence; without a failing check it is a wish (perf/budget-in-ci).
- Budget what people feel (LCP, INP, CLS) and what causes it (kilobytes, requests, long tasks).
- Start from today's value and tighten; do not copy a number from an article.
- Count compressed bytes per route, not the sum of the project.
- Laboratory runs compare releases; the field says how it is for people. Look at the 75th percentile.
- Over budget means: remove, delay, or raise the number in a commit that says why.
- Test on the hardware of your visitors: a mid-range phone, a slow network.

## Do this

1. Measure the main routes three times and take the median. Look at field data when there is any (Search Console, CrUX, own beacons).
2. Write the table: route, metric, today, budget.
3. Add `size-limit` for scripts; it is quick and stable, so it may block a merge.
4. Add Lighthouse CI for a few routes with several runs; assert on numbers, warn on the score.
5. Send `web-vitals` from real visits, without personal data, and look at it weekly.
6. Write in the contributing guide who decides when a budget breaks.

## Check

- Add a large package on a branch: the check must fail with a message that names the route.
- `npx github:dawidolko/frontend-skills audit --url URL` runs Lighthouse on a page and maps the results to rules.

## References

- [references/budgets.md](references/budgets.md): a method for choosing numbers, size-limit and Lighthouse CI configurations, a field beacon, bundle analysis and what to cut first. Read it when you introduce or repair a budget.
- [references/example.md](references/example.md): a limit that stops a merge, bad and good side by side with the reasons, and a checklist to run. Read it before the first change of this kind.
