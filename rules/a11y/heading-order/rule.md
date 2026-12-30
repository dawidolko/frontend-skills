---
id: a11y/heading-order
title: "Heading levels go down one step at a time: an h2 is followed by an h3, not by an h4."
severity: moderate
check: static
applies:
  - html
  - angular
  - vue
  - svelte
  - astro
  - jsx
wcag:
  - 1.3.1
level: A
axe:
  - heading-order
lighthouse:
  - heading-order
skill: fe-html
since: 1.0.0
sources:
  - title: W3C WAI, Page structure tutorial, Headings
    url: https://www.w3.org/WAI/tutorials/page-structure/headings/
  - title: WCAG 2.2, Understanding SC 1.3.1 Info and Relationships
    url: https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html
---

## Why

Screen reader users move through a page by its headings and hear the level of each. A jump from level 2 to level 4 sounds like a missing section. The usual cause is choosing the tag for its font size.

## Fix

Choose the level from the structure and set the size with a class or a type token. A component that appears at different depths takes the level as a prop.

## Examples

```html
<!-- bad -->
<h2>Delivery</h2>
<h4>Courier</h4>
<!-- good -->
<h2>Delivery</h2>
<h3 class="text-small">Courier</h3>
```
