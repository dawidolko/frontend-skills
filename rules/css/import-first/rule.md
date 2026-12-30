---
id: css/import-first
title: "\"@import stands at the top of a stylesheet, before every other rule.\""
severity: serious
check: static
applies:
  - css
skill: fe-css-architecture
since: 1.0.0
sources:
  - title: W3C, CSS Cascading and Inheritance 5, the @import rule
    url: https://www.w3.org/TR/css-cascade-5/#at-import
  - title: MDN, @import
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@import
---

## Why

A browser ignores an `@import` that follows any other rule, without an error. The file looks right, the imported styles are simply missing. Only `@charset` and `@layer` statements may come first.

## Fix

Move the import to the top of the file. To keep the imported styles weaker than the local ones, give them a layer: `@import "./base.css" layer(base);`.

## Examples

```css
/* bad: ignored */
body { margin: 0; }
@import "./theme.css";
/* good */
@layer base, components;
@import "./theme.css" layer(base);
body { margin: 0; }
```
