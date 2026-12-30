---
id: html/duplicate-id
title: An id is used once in a document.
severity: serious
check: static
applies:
  - html
axe:
  - duplicate-id-aria
skill: fe-html
since: 1.0.0
sources:
  - title: WHATWG HTML, the id attribute
    url: https://html.spec.whatwg.org/multipage/dom.html#the-id-attribute
  - title: WCAG 2.2, technique H93
    url: https://www.w3.org/WAI/WCAG22/Techniques/html/H93
---

## Why

`for`, `aria-labelledby`, `aria-describedby`, a link to `#section` and `getElementById` all take the first match. With a second element of the same id, a label names the wrong field and an error message belongs to nobody.

## Fix

Rename one of them. In components generate ids (`useId` in React and Vue, `$props.id()` in Svelte) instead of writing them.

## Examples

```html
<!-- bad -->
<label for="email">Email</label><input id="email">
<label for="email">Newsletter email</label><input id="email">
<!-- good -->
<label for="email">Email</label><input id="email">
<label for="news-email">Newsletter email</label><input id="news-email">
```
