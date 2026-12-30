---
id: perf/virtualize-long-lists
title: A list of many hundred rows is paged, or renders only the rows in view.
severity: moderate
check: manual
applies:
  - html
  - angular
  - vue
  - svelte
  - astro
  - jsx
skill: fe-data-tables
since: 1.0.0
sources:
  - title: web.dev, How large DOM sizes affect interactivity
    url: https://web.dev/articles/dom-size-and-interactivity
  - title: MDN, content-visibility
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/content-visibility
  - title: TanStack Virtual
    url: https://tanstack.com/virtual/latest
---

## Why

Each keystroke in a filter makes the browser recalculate style and layout for every row on the page. With thousands of rows the field lags behind the typing on a mid-range phone.

## Fix

Prefer pages: they keep a place people can return to and link. For one long scroll, render a window of rows and give the table `aria-rowcount` and each row `aria-rowindex`. For long static content try `content-visibility: auto` with `contain-intrinsic-size` first.

## Examples

```jsx
// bad
{orders.map((o) => <Row key={o.id} order={o} />)} // 8,000 rows
// good
{page.items.map((o) => <Row key={o.id} order={o} />)}
<Pagination page={page.number} pages={page.total} />
```
