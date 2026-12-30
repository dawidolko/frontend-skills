---
id: design/numeric-align
title: Numbers in a column are aligned to the end, with tabular figures and one precision.
severity: moderate
check: manual
applies:
  - html
  - angular
  - vue
  - svelte
  - astro
  - jsx
  - css
  - scss
skill: fe-data-tables
since: 1.0.0
sources:
  - title: GOV.UK Design System, Table, numbers in a table
    url: https://design-system.service.gov.uk/components/table/
  - title: MDN, font-variant-numeric
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-numeric
---

## Why

People compare numbers by the length of the digits. In a left-aligned column 9 and 1,204 start at the same place, and with proportional figures the digits do not line up even at the right edge.

## Fix

Set `text-align: end` and `font-variant-numeric: tabular-nums` on numeric cells and their headers, format with `Intl.NumberFormat` and the same number of decimals, and put the unit in the header. Codes and phone numbers are text and stay at the start.

## Examples

```css
td.num, th.num { text-align: end; font-variant-numeric: tabular-nums; }
```
