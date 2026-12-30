---
id: html/details-summary
title: The first child of a details element is its summary.
severity: moderate
check: static
applies:
  - html
  - angular
  - vue
  - svelte
  - astro
  - jsx
skill: fe-html
since: 1.0.0
sources:
  - title: WHATWG HTML, the details element (content model)
    url: https://html.spec.whatwg.org/multipage/interactive-elements.html#the-details-element
  - title: MDN, the Details disclosure element
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details
---

## Why

Without a `<summary>` the browser invents one that says "Details" in its own language, so the control has a name nobody wrote. A summary that comes later in the content is moved to the top, which surprises anyone reading the source.

## Fix

Start each `<details>` with a `<summary>` that names what opens. A heading may go inside the summary.

## Examples

```html
<!-- bad -->
<details><p>Two working days.</p></details>
<!-- good -->
<details><summary>How long does delivery take?</summary><p>Two working days.</p></details>
```
