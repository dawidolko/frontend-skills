---
id: ux/refresh-in-place
title: Live data updates in place, shows its age, and never moves what the person is using.
severity: moderate
check: manual
applies:
  - html
  - angular
  - vue
  - svelte
  - astro
  - jsx
wcag:
  - 2.2.2
level: A
skill: fe-dashboards
since: 1.0.0
sources:
  - title: WCAG 2.2, Understanding SC 2.2.2 Pause, Stop, Hide
    url: https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html
  - title: Carbon Design System, Dashboards
    url: https://carbondesignsystem.com/data-visualization/dashboards/
---

## Why

A row that jumps while the finger is on its way opens the wrong order. A figure without a time looks current for hours after the connection was lost.

## Fix

Keep the order of rows during an update and offer "4 new orders" as a button at the top. Show "Updated 10:42", turn it into a warning when the data is old, and let people pause the updates. Announce only what matters, not each tick.

## Examples

```html
<p>Updated <time datetime="2026-01-15T10:42">10:42</time> <button type="button" aria-pressed="false">Pause updates</button></p>
<button type="button">Show 4 new orders</button>
```
