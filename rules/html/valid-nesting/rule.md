---
id: html/valid-nesting
title: "A paragraph holds only phrasing content: no div, list, heading, table or another p inside a p."
severity: serious
check: static
applies:
  - html
  - vue
  - svelte
  - astro
  - jsx
  - angular
skill: fe-html
since: 1.0.0
sources:
  - title: WHATWG HTML, the p element
    url: https://html.spec.whatwg.org/multipage/grouping-content.html#the-p-element
  - title: React, hydrateRoot, handling mismatches
    url: https://react.dev/reference/react-dom/client/hydrateRoot#suppressing-unavoidable-hydration-mismatch-errors
---

## Why

The parser closes a `<p>` as soon as a block element starts. The styles of the paragraph stop halfway, the closing tag makes an empty extra paragraph, and a server-rendered React, Vue or Svelte page reports a hydration error because the browser built another tree.

## Fix

Use a `<div>` for the outer element, or end the paragraph before the block starts. In components that receive children, render a `<div>` unless you control what goes in.

## Examples

```jsx
// bad
<p>Includes: <ul><li>Tent</li></ul></p>
// good
<div><p>Includes:</p><ul><li>Tent</li></ul></div>
```
