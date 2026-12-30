---
id: a11y/drag-alternative
title: Everything that works by dragging also works with single taps or buttons.
severity: serious
check: manual
applies:
  - html
  - angular
  - vue
  - svelte
  - astro
  - jsx
wcag:
  - 2.5.7
level: AA
skill: fe-mobile
since: 1.0.0
sources:
  - title: WCAG 2.2, Understanding SC 2.5.7 Dragging Movements
    url: https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html
---

## Why

Dragging needs a steady hand that holds and moves at the same time. People with tremor, people who use a head pointer or a switch, and anyone with one hand on a phone cannot reorder a list or set a slider that knows only the drag.

## Fix

Add buttons that do the same: "Move up" and "Move down" on a sortable row, a number field beside a slider, "Move to…" on a board card, a file button beside a drop zone. Dragging stays as the shortcut.

## Examples

```html
<!-- bad: the row can only be dragged -->
<li draggable="true">Invoice</li>
<!-- good -->
<li draggable="true">Invoice
  <button type="button" aria-label="Move Invoice up">↑</button>
  <button type="button" aria-label="Move Invoice down">↓</button>
</li>
```
