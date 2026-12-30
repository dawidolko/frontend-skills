---
id: design/chart-type
title: The form of a chart follows the question; bars start at zero.
severity: moderate
check: manual
applies:
  - html
  - angular
  - vue
  - svelte
  - astro
  - jsx
skill: fe-charts
since: 1.0.0
sources:
  - title: U.S. Web Design System, Data visualizations
    url: https://designsystem.digital.gov/components/data-visualizations/
  - title: Carbon Design System, Chart types
    url: https://carbondesignsystem.com/data-visualization/chart-types/
---

## Why

People judge length and position well and angles and areas badly. A pie with eight slices, a bubble grid or a second axis makes them guess, and a bar that starts at 95 turns two percent into a cliff.

## Fix

Change over time is a line, a comparison of named things is a sorted bar, a part of a whole with two or three parts may be a stacked bar, a relation is a scatter plot, one number is a number. Say so when an axis of a line chart does not start at zero.

## Examples

```text
bad   donut with 9 countries and a legend
good  horizontal bars, sorted, the 5 largest countries plus "Other", value at the end of each bar
```
