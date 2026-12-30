---
id: a11y/chart-alternative
title: A chart has a short name, a text that states its finding, and its data as a table.
severity: serious
check: manual
applies:
  - html
  - angular
  - vue
  - svelte
  - astro
  - jsx
wcag:
  - 1.1.1
level: A
skill: fe-charts
since: 1.0.0
sources:
  - title: W3C WAI, Images tutorial, Complex images
    url: https://www.w3.org/WAI/tutorials/images/complex/
  - title: WCAG 2.2, Understanding SC 1.1.1 Non-text Content
    url: https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html
---

## Why

A canvas is one empty box to a screen reader, and an SVG with two hundred paths is worse. An alternative that says "bar chart of sales" repeats the form and leaves out the point.

## Fix

Name the chart in a `<figcaption>`, state the finding in one sentence, and offer the numbers in a table, folded into `<details>` when space is short. Hide the drawing with `aria-hidden` or give the `<svg>` `role="img"` and a label.

## Examples

```html
<!-- bad -->
<canvas id="sales"></canvas>
<!-- good -->
<figure>
  <figcaption>Orders per month: a third more in June than in May</figcaption>
  <canvas id="sales" aria-hidden="true"></canvas>
  <details><summary>Show the numbers</summary><table>…</table></details>
</figure>
```
