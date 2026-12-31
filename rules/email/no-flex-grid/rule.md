---
id: email/no-flex-grid
title: The layout of an email uses tables and inline-block, not flexbox, grid or positioning.
severity: serious
check: static
applies:
  - html
  - jsx
skill: fe-email-html
since: 1.1.0
sources:
  - title: "Can I email, display:flex"
    url: https://www.caniemail.com/features/css-display-flex/
  - title: "Can I email, display:grid"
    url: https://www.caniemail.com/features/css-display-grid/
  - title: Can I email, position
    url: https://www.caniemail.com/features/css-position/
---

## Why

Outlook for Windows and many mail apps drop `display: flex`, `display: grid` and `position`. The columns then fall apart or lie on top of each other in a message that you cannot take back.

## Fix

Build columns with a table, or with `inline-block` cells that wrap on a narrow screen. In React Email use `Row` and `Column`, in MJML `mj-section` and `mj-column`.

## Examples

```html
<!-- bad -->
<div style="display: flex"><div>Order</div><div>24 zł</div></div>
<!-- good -->
<table role="presentation" width="100%"><tr><td>Order</td><td align="right">24 zł</td></tr></table>
```
