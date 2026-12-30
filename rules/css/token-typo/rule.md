---
id: css/token-typo
title: A var() without a fallback names a custom property that the project defines.
severity: serious
check: static
applies:
  - project
skill: fe-design-tokens
since: 1.0.0
sources:
  - title: W3C, CSS Custom Properties, invalid variables
    url: https://www.w3.org/TR/css-variables-1/#invalid-variables
  - title: MDN, Using CSS custom properties
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties
---

## Why

`var(--color-primry)` is valid syntax, so no tool complains. At run time the property has no value and the declaration falls back to inherited or initial: transparent backgrounds, black text, no spacing. Agents invent plausible token names often.

## Fix

Use the name that exists. When the token is new, define it on `:root` with the others first.

## Examples

```css
:root { --color-primary: #1d4ed8; }
/* bad */
.button { background: var(--color-primry); }
/* good */
.button { background: var(--color-primary); }
```
