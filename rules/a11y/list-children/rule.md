---
id: a11y/list-children
title: ul and ol hold only li elements; dl holds dt, dd, or div groups of them.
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
  - list
  - definition-list
lighthouse:
  - list
  - definition-list
skill: fe-html
since: 1.0.0
sources:
  - title: WHATWG HTML, the ul element (content model)
    url: https://html.spec.whatwg.org/multipage/grouping-content.html#the-ul-element
  - title: WHATWG HTML, the dl element (content model)
    url: https://html.spec.whatwg.org/multipage/grouping-content.html#the-dl-element
  - title: WCAG 2.2, Understanding SC 1.3.1 Info and Relationships
    url: https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html
---

## Why

"List, 5 items" helps a screen reader user decide whether to listen. A wrapper `<div>` or a separator between the list and its items breaks that count, and some readers stop announcing the list at all.

## Fix

Make each direct child an `<li>` and put wrappers, dividers and headings inside an item or outside the list. Draw separators with a border or `::before`.

## Examples

```html
<!-- bad -->
<ul>
  <div class="row"><li>Milk</li></div>
</ul>
<!-- good -->
<ul>
  <li class="row">Milk</li>
</ul>
```
