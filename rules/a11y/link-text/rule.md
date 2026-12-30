---
id: a11y/link-text
title: Link text says where the link goes; "click here", "read more" and "here" do not.
severity: moderate
check: static
applies:
  - html
  - angular
  - vue
  - svelte
  - astro
  - jsx
wcag:
  - 2.4.4
level: A
lighthouse:
  - link-text
skill: fe-microcopy
since: 1.0.0
sources:
  - title: WCAG 2.2, Understanding SC 2.4.4 Link Purpose (In Context)
    url: https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html
  - title: W3C WAI, Writing for Web Accessibility
    url: https://www.w3.org/WAI/tips/writing/#make-link-text-meaningful
---

## Why

Screen readers can list the links of a page without the text around them: five times "read more" gives no way to choose. Search engines read the same words to learn what the target is about, and everyone else scans links before sentences.

## Fix

Use the name of the target or the result of following it. When the design needs a short label, extend the accessible name with visually hidden text that starts with the visible words.

## Examples

```html
<!-- bad -->
<p>To change your address, <a href="/account/address">click here</a>.</p>
<!-- good -->
<p>You can <a href="/account/address">change your address</a> in your account.</p>
```
