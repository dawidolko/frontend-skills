---
id: email/layout-table-role
title: "A table that only makes the layout of an email has role='presentation'."
severity: moderate
check: static
applies:
  - html
  - jsx
wcag:
  - 1.3.1
level: A
skill: fe-email-html
since: 1.1.0
sources:
  - title: W3C, Tables tutorial, layout tables
    url: https://www.w3.org/WAI/tutorials/tables/tips/
  - title: WAI-ARIA 1.2, presentation role
    url: https://www.w3.org/TR/wai-aria-1.2/#presentation
---

## Why

An email is a nest of tables. Without the role a screen reader reads "table, three rows, two columns" at every level before it comes to the words.

## Fix

Put `role="presentation"` on every table used for layout. A table with real data, such as the lines of an invoice, keeps its role and gets `<th scope="col">`.

## Examples

```html
<!-- bad -->
<table width="600"><tr><td>Hello</td></tr></table>
<!-- good -->
<table role="presentation" width="600"><tr><td>Hello</td></tr></table>
```
