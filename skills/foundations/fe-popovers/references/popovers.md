# Popovers and overlays reference

Depth for the `fe-popovers` skill. Rule ids in brackets: `frontend-skills explain <id>`. Baseline status from the web-features package 3.51.0, read on 2026-12-22; recheck before you drop a fallback.

## Which element

| The overlay | Element | Closes by itself |
| --- | --- | --- |
| Menu, picker, filter panel next to a button | `popover` (same as `popover="auto"`) | Outside click, Escape, another auto popover |
| Tooltip or preview that must not close an open menu | `popover="hint"` | Outside click, Escape, another hint |
| Toast or panel the code controls | `popover="manual"` | Never: give it a close button |
| Question the person must answer, form over the page | `<dialog>` + `show-modal` | Escape; outside click only with `closedby="any"` |
| Text that expands in the page | `<details>` | Not an overlay |

## Status

| Feature | Baseline | Since |
| --- | --- | --- |
| `<dialog>`, `inert` | Widely available | 2024-09-14, 2025-10-11 |
| `popover`, `popovertarget` | Newly available | 2025-01-27 |
| `commandfor`, `command` | Newly available | 2025-12-12 |
| `@starting-style`, `transition-behavior` | Newly available | 2024-08-06 |
| CSS anchor positioning | Newly available | 2026-12-08 |
| `popover="hint"`, `closedby` | Newly available | 2026-12-14 |
| `overlay` in transitions, `interestfor` | Not Baseline (Chromium only) | - |

Unknown attributes and values fail softly except one: a browser without `popover="hint"` treats it as `manual`, so give it a way to close.

## Buttons that need no JavaScript

```html
<button type="button" popovertarget="account">Account</button>
<ul id="account" class="menu" popover>
  <li><a href="/settings">Settings</a></li>
</ul>

<button type="button" commandfor="confirm" command="show-modal">Delete</button>
<dialog id="confirm" aria-labelledby="confirm-title">
  <h2 id="confirm-title">Delete this list?</h2>
  <button type="button" commandfor="confirm" command="close">Keep it</button>
  <button type="submit" form="delete-form">Delete</button>
</dialog>
```

- The button exposes expanded or collapsed on its own; do not add `aria-expanded` by hand. Escape returns focus to the button.
- React writes these attributes as `popoverTarget`, `commandFor` and `command`.
- Built-in commands: `show-modal`, `close`, `request-close`, `show-popover`, `hide-popover`, `toggle-popover`. Your own start with `--` and arrive in a `command` event on the target [html/invoker-target].

## Position

```css
@supports (anchor-name: --a) {
  .account-button { anchor-name: --account; }
  .menu {
    inset: auto;                                   /* undo the centred default */
    margin: 0.25rem 0 0;
    position-anchor: --account;
    position-area: block-end span-inline-end;
    position-try-fallbacks: flip-block, flip-inline;
  }
}
```

- An open popover is in the top layer: `overflow: hidden` and `z-index` of its parents no longer matter, and a `position: relative` wrapper does not hold it either. The fallback is therefore the browser's own centred panel, not `top: 100%`.
- Several menus on a page need one `anchor-name` each; `anchor-scope` limits a repeated name to its component.

## Entry and exit

```css
.menu { opacity: 0; }
.menu:popover-open { opacity: 1; }

@media (prefers-reduced-motion: no-preference) {
  .menu { translate: 0 -0.25rem; transition: opacity 0.15s, translate 0.15s, display 0.15s allow-discrete, overlay 0.15s allow-discrete; }
  .menu:popover-open { translate: none; }
  @starting-style {
    .menu:popover-open { opacity: 0; translate: 0 -0.25rem; }
  }
}
```

The closed rule is where it leaves to, the open rule is where it rests, `@starting-style` is where it comes from and stands last [css/starting-style-order]. Without `allow-discrete` the exit is cut off [css/discrete-transition].

## What to delete after the change

Outside-click listeners, `keydown` handlers for Escape, focus return code, portals to `<body>`, `z-index: 9999`, scroll and resize listeners that recompute a position, and the library once nothing imports it.

## Sources

- MDN, Using the Popover API: https://developer.mozilla.org/en-US/docs/Web/API/Popover_API/Using
- MDN, popover: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/popover
- MDN, button (command, commandfor): https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button
- HTML Standard, popover: https://html.spec.whatwg.org/multipage/popover.html
- MDN, CSS anchor positioning: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_anchor_positioning
- MDN, transition-behavior: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transition-behavior
- web-features (Baseline data): https://github.com/web-platform-dx/web-features
