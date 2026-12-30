---
id: ui/one-primitive-library
title: A project builds its dialogs, menus and popovers on one library of primitives.
severity: moderate
check: manual
applies:
  - project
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
  - title: Base UI, About
    url: https://base-ui.com/react/overview/about
  - title: Radix Primitives, Introduction
    url: https://www.radix-ui.com/primitives/docs/overview/introduction
---

## Why

Two libraries mean two focus traps, two layer stacks and two scroll locks that do not know each other. A menu of one library inside a dialog of the other closes the dialog on the first click or opens behind it. The visitor downloads both.

## Fix

Choose one and write it down as a lesson. During a migration replace whole families (all dialogs, then all menus), not single files, and never nest the two.

## Examples

```text
bad   dialogs from Radix, a combobox from Headless UI, tooltips from Floating UI by hand
good  everything from Base UI; one exception, with its reason, in .frontend-skills/lessons.md
```
