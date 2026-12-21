---
id: html/invoker-target
title: popovertarget and commandfor sit on a button, name an element that exists, and ask for something that element can do.
severity: serious
check: static
applies:
  - html
  - angular
  - vue
  - svelte
  - astro
  - jsx
skill: fe-popovers
since: 0.2.0
sources:
  - title: HTML Standard, the button element (commandfor and command)
    url: https://html.spec.whatwg.org/multipage/form-elements.html#the-button-element
  - title: HTML Standard, the popover target attributes
    url: https://html.spec.whatwg.org/multipage/popover.html#the-popover-target-attributes
  - title: MDN, the button element
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button
---

## Why

A button with `popovertarget` or `commandfor` opens a popover or a dialog with no JavaScript, and that is also why its mistakes are silent: a misspelled id, a target without `popover`, `show-modal` aimed at a `<div>`, a made-up command or the attribute on a link produce no error. The button just does nothing.

## Fix

Put the attributes on `<button type="button">`. Point them at the id of an element in the same tree: a `popover` element for `popovertarget`, `show-popover`, `hide-popover` and `toggle-popover`; a `<dialog>` for `show-modal`, `close` and `request-close`. A command of your own starts with two hyphens (`--rotate`) and is handled in a `command` event. `command` and `commandfor` always come together.

## Examples

```html
<!-- bad: a link cannot be an invoker, and the target is not a popover -->
<a popovertarget="menu">Menu</a>
<div id="menu">…</div>
<!-- good -->
<button type="button" popovertarget="menu">Menu</button>
<div id="menu" popover>…</div>
<button type="button" commandfor="cart" command="show-modal">Cart</button>
<dialog id="cart" aria-labelledby="cart-title">…</dialog>
```
