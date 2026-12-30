---
id: design/chart-direct-labels
title: Series are labelled on the chart and differ in more than colour.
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
  - 1.4.1
level: A
skill: fe-charts
since: 1.0.0
sources:
  - title: U.S. Web Design System, Data visualizations
    url: https://designsystem.digital.gov/components/data-visualizations/
  - title: WCAG 2.2, Understanding SC 1.4.1 Use of Color
    url: https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
---

## Why

A legend sends the eye back and forth for each line, and with four similar blues or a colour vision deficiency the match is a guess.

## Fix

Write the name of the series at the end of its line or beside its bar. Limit the chart to about five series, grey out the ones that are context, and add dashes, markers or patterns. Lines and bars need 3:1 against the background.

## Examples

```html
<!-- bad: a legend with four shades of blue -->
<!-- good -->
<path class="line this-year" d="…"/><text x="612" y="84">2026</text>
<path class="line last-year" stroke-dasharray="4 4" d="…"/><text x="612" y="131">2025</text>
```
