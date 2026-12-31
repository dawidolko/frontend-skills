---
id: email/style-in-head
title: The style blocks of an email stand in the head and stay under 16,384 characters together.
severity: serious
check: static
applies:
  - html
skill: fe-email-html
since: 1.1.0
sources:
  - title: Gmail, CSS support
    url: https://developers.google.com/workspace/gmail/design/css
  - title: Can I email, style element
    url: https://www.caniemail.com/features/html-style/
---

## Why

Gmail reads `<style>` only from the head and drops the block that goes over 16,384 characters, with every block after it. The message then arrives without its mobile layout.

## Fix

Move the blocks to the head, send only the rules the message uses, and put what must never be lost (colours, sizes, padding) inline.

## Examples

```html
<!-- bad -->
<body><style>.btn { padding: 12px }</style>…
<!-- good -->
<head><style>@media (max-width: 480px) { .col { width: 100% !important } }</style></head>
```
