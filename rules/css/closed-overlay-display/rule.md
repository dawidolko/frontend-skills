---
id: css/closed-overlay-display
title: display is never set on a dialog or a popover itself, only on its open state ([open], :popover-open), so a closed one stays hidden.
severity: serious
check: static
applies:
  - css
  - scss
  - less
  - html
  - vue
  - svelte
  - astro
  - jsx
  - angular
skill: fe-popovers
since: 0.2.0
sources:
  - title: HTML Standard, Rendering, flow content (closed dialogs and popovers)
    url: https://html.spec.whatwg.org/multipage/rendering.html#flow-content-3
  - title: MDN, the popover global attribute
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/popover
  - title: MDN, the dialog element
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog
---

## Why

A browser hides a closed `<dialog>` and a closed popover with one `display: none` in its own stylesheet. Any author rule beats that stylesheet, so `dialog { display: flex }` puts every closed dialog on the page: it is visible, its buttons take the keyboard focus, and `showModal()` seems to do nothing.

## Fix

Move the layout to the open state: `dialog[open] { display: flex }`, `[popover]:popover-open { display: grid }`, or put the flex or grid container on an element inside. With Tailwind write `open:flex` instead of `flex` on the element itself.

## Examples

```css
/* bad: the closed dialog is shown */
dialog { display: flex; flex-direction: column; }
/* good */
dialog { flex-direction: column; }
dialog[open] { display: flex; }
```
