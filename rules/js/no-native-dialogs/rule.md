---
id: js/no-native-dialogs
title: The page asks and informs with its own dialog or status message, not with alert, confirm or prompt.
severity: moderate
check: static
applies:
  - jsx
  - html
  - vue
  - svelte
  - astro
skill: fe-a11y-dialog
since: 1.0.0
sources:
  - title: MDN, Window alert()
    url: https://developer.mozilla.org/en-US/docs/Web/API/Window/alert
  - title: MDN, the Dialog element
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog
---

## Why

These boxes stop the whole page, cannot be styled or translated, name the site instead of the task, and offer "OK" where the person needs "Delete order". Browsers block them in cross-origin frames and let people silence them, after which `confirm()` returns false for ever.

## Fix

Show the result of an action next to it with a status message. Ask before a destructive action in a `<dialog>` opened with `showModal()`, with the action named on the button. Prefer undo to a question when the action can be reversed.

## Examples

```js
// bad
if (confirm('Are you sure?')) remove(order)
// good
deleteDialog.showModal() // <dialog> with "Delete order 42?" and the buttons "Delete order" and "Keep it"
```
