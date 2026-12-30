---
id: design/colour-roles
title: Each colour has a job; the accent marks what can be pressed, status colours mark status.
severity: moderate
check: manual
applies:
  - css
  - scss
  - less
skill: fe-color-system
since: 1.0.0
sources:
  - title: U.S. Web Design System, Using color
    url: https://designsystem.digital.gov/design-tokens/color/overview/
  - title: WCAG 2.2, Understanding SC 1.4.1 Use of Color
    url: https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
---

## Why

When the brand blue is on buttons, headings, icons and borders alike, nothing says what reacts to a click. When green is both the brand and "paid", a green button looks like a success message.

## Fix

List the roles first: page, surface, raised surface, text, quiet text, border, action, action text, focus, success, warning, danger. Give each a value per theme. Use the accent on a tenth of the screen or less, and pair each status colour with a word or an icon.

## Examples

```css
:root {
  --surface: #ffffff; --text: #1a1d21; --text-quiet: #59616b; --border: #d5d9de;
  --action-bg: #0b57d0; --action-text: #ffffff; --danger: #b3261e;
}
```
