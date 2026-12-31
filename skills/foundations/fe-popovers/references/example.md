# Worked example: a small menu that opens over the page

The task: "Open the account menu from the header, with a short fade."

## Bad

```html
<style>
  .menu[popover] { display: grid; opacity: 1; transition: opacity 0.2s; }
</style>
<button type="button" popovertarget="acount">Account</button>
<div id="account" class="menu" popover>
  <a href="/orders">Orders</a>
</div>
```

The audit reports `css/closed-overlay-display`.

## Good

```html
<style>
  .menu { opacity: 0; transition: opacity 0.2s, display 0.2s allow-discrete, overlay 0.2s allow-discrete; }
  .menu:popover-open { display: grid; opacity: 1; }
  @starting-style {
    .menu:popover-open { opacity: 0; }
  }
</style>
<button type="button" popovertarget="account">Account</button>
<div id="account" class="menu" popover>
  <a href="/orders">Orders</a>
</div>
```

## Why

- `display: grid` without `:popover-open` beats the rule of the browser that hides a closed popover, so it was always on the page.
- The target had a typing mistake. The button did nothing, without any error.
- `@starting-style` gives the browser a first value to start the fade from. `allow-discrete` keeps the box there while it fades out.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `html/invoker-target` and no `css/closed-overlay-display`.
- [ ] Escape and a click outside close it, and the focus returns to the button.
- [ ] It is not cut off by a parent with `overflow: hidden`, because it is in the top layer.
- [ ] With less motion asked for, it simply appears.
