---
id: ux/current-location
title: "Each page shows where it is: in the menu, in its heading, in its title and in its address."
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
  - 2.4.8
level: AAA
skill: fe-navigation
since: 1.0.0
sources:
  - title: GOV.UK Design System, Breadcrumbs
    url: https://design-system.service.gov.uk/components/breadcrumbs/
  - title: MDN, aria-current
    url: https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-current
---

## Why

Most visitors arrive from a search engine in the middle of the site. Without a marked menu entry and a clear heading they cannot tell what the page belongs to, and they leave instead of going one level up.

## Fix

Mark the menu entry with `aria-current="page"` and style that attribute, not a separate class. Use the same words in the menu, the `<h1>` and the `<title>`. From the third level down add breadcrumbs.

## Examples

```html
<nav aria-label="Main">
  <a href="/orders" aria-current="page">Orders</a>
  <a href="/customers">Customers</a>
</nav>
<h1>Orders</h1>
```
