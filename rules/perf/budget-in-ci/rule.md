---
id: perf/budget-in-ci
title: The build fails when JavaScript, CSS or images grow past a written budget.
severity: moderate
check: manual
applies:
  - project
skill: fe-perf-budgets
since: 1.0.0
sources:
  - title: web.dev, Performance budgets 101
    url: https://web.dev/articles/performance-budgets-101
  - title: Size Limit
    url: https://github.com/ai/size-limit
---

## Why

A page never becomes slow in one commit. It gains a date library, a chart, a second icon set, 20 kB at a time, and each review says it is only 20 kB. A number that a machine checks is the only reviewer who adds them up.

## Fix

Measure the current compressed size of the entry of each route, set the limit a little above it, and run the check on each pull request. Raise a limit in its own commit, with the reason.

## Examples

```json
{ "size-limit": [{ "path": "dist/assets/index-*.js", "limit": "120 kB" }] }
```
