---
id: css/starting-style-order
title: Put @starting-style after the rule it belongs to, or last inside it; placed before, it is overridden and nothing animates.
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
skill: fe-popovers
since: 0.2.0
sources:
  - title: MDN, @starting-style
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@starting-style
  - title: W3C, CSS Transitions Level 2, defining before-change style
    url: https://www.w3.org/TR/css-transitions-2/#defining-before-change-style
---

## Why

`@starting-style` adds no specificity. When the normal rule for the same selector comes later in the file, it wins the cascade for the starting value too, so the element starts and ends at the same value and appears with a jump. No tool reports an error.

## Fix

Put the `@starting-style` block after the rule that sets the final values, or nest it as the last thing inside that rule.

## Examples

```css
/* bad: the rule below overrides the start */
@starting-style { .toast { opacity: 0; } }
.toast { opacity: 1; transition: opacity 0.2s; }
/* good */
.toast {
  opacity: 1;
  transition: opacity 0.2s;
  @starting-style { opacity: 0; }
}
```
