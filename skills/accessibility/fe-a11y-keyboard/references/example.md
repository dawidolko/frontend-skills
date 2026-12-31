# Worked example: a menu row that works without a mouse

The task: "Let people open an order from the list and archive it." Only the mouse was tested.

## Bad

```html
<style>
  .row :focus { outline: none; }
</style>
<div class="row">
  <a onclick="openOrder(118)">Order 118</a>
  <div tabindex="3" onclick="archive(118)">Archive</div>
</div>
```

The audit reports `a11y/focus-visible`, `a11y/link-is-link`, `a11y/no-click-on-static`, `a11y/positive-tabindex`, `js/no-inline-handlers`.

## Good

```html
<style>
  .row :focus-visible { outline: 3px solid #005e55; outline-offset: 2px; }
</style>
<div class="row">
  <a href="/orders/118">Order 118</a>
  <button type="button" data-archive="118">Archive</button>
</div>
```

## Why

- An `a` without `href` is not in the tab order and has no link role.
- `tabindex="3"` jumps before the rest of the page. The order of the HTML is the order people expect.
- Without an outline nobody using the keyboard knows where they are. `:focus-visible` shows it to them and not after a click.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `a11y/focus-visible`, `a11y/link-is-link` or `a11y/positive-tabindex`.
- [ ] Put the mouse away and do the whole task with Tab, Shift+Tab, Enter, Space and Escape.
- [ ] After a row is archived the focus goes to the next row, not to the top of the page.
- [ ] A sticky header never covers the element with the focus.
