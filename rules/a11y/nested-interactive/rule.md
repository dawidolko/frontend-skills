---
id: a11y/nested-interactive
title: "A button or link holds no other control: no link in a button, no button in a link, no input in either."
severity: serious
check: static
applies:
  - html
  - angular
  - vue
  - svelte
  - astro
  - jsx
wcag:
  - 4.1.2
level: A
axe:
  - nested-interactive
skill: fe-a11y-aria
since: 1.0.0
sources:
  - title: WHATWG HTML, the button element (content model)
    url: https://html.spec.whatwg.org/multipage/form-elements.html#the-button-element
  - title: WHATWG HTML, the a element (content model)
    url: https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-a-element
  - title: WCAG 2.2, Understanding SC 4.1.2 Name, Role, Value
    url: https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html
---

## Why

A screen reader reads a button or a link as one control and may never announce the one inside. For everyone else the click area is a guess: the inner control bubbles its click to the outer one, and an HTML parser closes a link when it meets another link, which also breaks hydration.

## Fix

Put the controls next to each other. For a card that is clickable as a whole, keep one link on the title, stretch it over the card with a positioned `::after`, and raise the other controls above it with `z-index`.

## Examples

```html
<!-- bad -->
<a href="/shoes/42"><h3>Trail shoe</h3><button type="button">Save</button></a>
<!-- good -->
<article class="card">
  <h3><a class="card-link" href="/shoes/42">Trail shoe</a></h3>
  <button type="button">Save</button>
</article>
```
