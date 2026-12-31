---
id: email/absolute-urls
title: Images and links in an email have a full https address.
severity: critical
check: static
applies:
  - html
  - jsx
skill: fe-email-html
since: 1.1.0
sources:
  - title: Can I email, img
    url: https://www.caniemail.com/features/html-img/
  - title: React Email, Image
    url: https://react.email/docs/components/image
  - title: MDN, img src
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img#src
---

## Why

A message has no address of its own, so `/logo.png` points nowhere: the picture is broken and the button does nothing.

## Fix

Write `https://…` in full, from one constant with the address of your site. The preview server of a template tool hides this mistake, because there the short path works.

## Examples

```html
<!-- bad -->
<img src="/logo.png" alt="Glina" width="96">
<!-- good -->
<img src="https://example.com/mail/logo.png" alt="Glina" width="96">
```
