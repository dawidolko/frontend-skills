---
id: css/property-descriptors
title: An @property rule has syntax, inherits and (unless the syntax is "*") initial-value; without them it is ignored as a whole.
severity: moderate
check: static
applies:
  - css
  - scss
  - less
  - html
  - vue
  - svelte
  - astro
skill: fe-css-modern
since: 0.2.0
sources:
  - title: MDN, @property
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@property
  - title: W3C, CSS Properties and Values API Level 1, the @property rule
    url: https://www.w3.org/TR/css-properties-values-api-1/#at-property-rule
---

## Why

Both `syntax` and `inherits` are required, and so is `initial-value` for every syntax except the universal one. Miss one and the browser drops the whole rule: the custom property stays an untyped string, so the gradient or number that was meant to animate jumps.

## Fix

Write all three descriptors: `syntax: "<angle>"; inherits: false; initial-value: 0deg;`. The initial value must be a plain value with no `var()`.

## Examples

```css
/* bad: no inherits, no initial-value */
@property --angle { syntax: "<angle>"; }
/* good */
@property --angle { syntax: "<angle>"; inherits: false; initial-value: 0deg; }
```
