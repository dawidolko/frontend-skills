---
id: design/kpi-context
title: A key figure shows what it is compared with, over which period, and whether that is good.
severity: moderate
check: manual
applies:
  - html
  - angular
  - vue
  - svelte
  - astro
  - jsx
skill: fe-dashboards
since: 1.0.0
sources:
  - title: Carbon Design System, Dashboards
    url: https://carbondesignsystem.com/data-visualization/dashboards/
  - title: WCAG 2.2, Understanding SC 1.4.1 Use of Color
    url: https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
---

## Why

"1,284" in large type answers nothing. Is it much, is it more than last week, does it include returns? And a red arrow down is good news when the figure is complaints.

## Fix

Put name, value with unit, period and comparison together: "Orders this week 1,284, 8% more than last week". Write the direction in words, not only with a colour or an arrow. Link the figure to the list it was counted from.

## Examples

```html
<!-- bad -->
<div class="kpi">1,284 <span class="green">▲ 8%</span></div>
<!-- good -->
<a class="kpi" href="/orders?week=52"><span>Orders this week</span> <strong>1,284</strong> <span>8% more than last week</span></a>
```
