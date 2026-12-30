---
id: ui/portal-stacking
title: "Portalled layers stand above the page without z-index battles: the app root has its own stacking context."
severity: moderate
check: manual
applies:
  - css
  - scss
  - jsx
  - vue
  - svelte
stack:
  - base-ui
  - radix
  - shadcn
  - bits-ui
  - reka-ui
  - kobalte
skill: fe-component-libraries
since: 1.0.0
sources:
  - title: Base UI, Quick start, Portals
    url: https://base-ui.com/react/overview/quick-start
  - title: MDN, isolation
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/isolation
---

## Why

A portal renders at the end of `<body>`. If a header has `z-index: 100` and no stacking context of its own, it covers the dialog; the usual answer is `z-index: 9999` on the dialog, and then the toast needs more.

## Fix

Put `isolation: isolate` on the element that holds the app. Portalled parts then come after it in the document and stand above it without a number. Keep a small named scale for the few layers that are left, such as toasts above dialogs.

## Examples

```css
/* bad */
.dialog { z-index: 99999; }
/* good */
#root { isolation: isolate; }
```
