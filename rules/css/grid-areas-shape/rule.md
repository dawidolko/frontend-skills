---
id: css/grid-areas-shape
title: grid-template-areas has the same number of cells in each row, and each name fills one rectangle.
severity: serious
check: static
applies:
  - css
  - scss
  - less
  - html
  - vue
  - svelte
  - astro
skill: fe-css-layout
since: 1.0.0
sources:
  - title: W3C, CSS Grid Layout 2, named areas
    url: https://www.w3.org/TR/css-grid-2/#grid-template-areas-property
  - title: MDN, grid-template-areas
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-template-areas
---

## Why

One missing cell or one L-shaped area makes the whole declaration invalid. The browser drops it, every item falls back to automatic placement and the page looks unstyled, with nothing in the console.

## Fix

Give each row the same number of names, use `.` for an empty cell, and keep the cells of one area together in a rectangle.

## Examples

```css
/* bad: the second row has two cells */
grid-template-areas: "head head head" "side main";
/* good */
grid-template-areas: "head head head" "side main main";
```
