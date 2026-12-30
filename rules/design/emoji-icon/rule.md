---
id: design/emoji-icon
title: Icons come from the project's icon set; an emoji is not an icon.
severity: minor
check: static
applies:
  - html
  - angular
  - vue
  - svelte
  - astro
  - jsx
skill: fe-ui-craft
since: 1.0.0
sources:
  - title: Unicode, UTS 51, Unicode Emoji (presentation differs per vendor)
    url: https://www.unicode.org/reports/tr51/
  - title: W3C WAI, Decorative images
    url: https://www.w3.org/WAI/tutorials/images/decorative/
---

## Why

Each system draws an emoji in its own style and size, so it never matches the interface and cannot take its colour, not even in dark mode. A screen reader says its Unicode name: a button with a rocket is "rocket".

## Fix

Use an icon of the project's set (see `fe-icons`), hide it with `aria-hidden="true"` and give the control a text or an `aria-label`. Emoji that people write themselves, such as reactions, are content and stay.

## Examples

```html
<!-- bad -->
<button type="button">🗑️</button>
<!-- good -->
<button type="button" aria-label="Delete order"><svg aria-hidden="true"><use href="#trash"></use></svg></button>
```
