# Worked example: a page that fits a phone

The task: "Show the plan of the festival full screen."

## Bad

```html
<meta name="viewport" content="width=1200, user-scalable=no">
<style>
  .plan { width: 1100px; height: 100vh; font-size: 2vw; }
</style>
<div class="plan">Friday, 14 May</div>
```

The audit reports `a11y/zoom-not-blocked`, `responsive/no-fixed-wide-width`, `responsive/no-viewport-font-size`, `responsive/dynamic-viewport-units`.

## Good

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  .plan { width: min(100%, 68.75rem); min-height: 100dvh; margin-inline: auto; font-size: clamp(1rem, 0.9rem + 0.5vw, 1.25rem); }
</style>
<div class="plan">Friday, 14 May</div>
```

## Why

- `width=1200` made the phone draw a small picture of a desktop page, and `user-scalable=no` forbade making it bigger.
- `100vh` on a phone includes the bar of the browser, so the bottom was hidden. `dvh` follows the visible part, `min-height` lets long text grow.
- A size in `vw` alone does not grow with zoom. The `rem` part of `clamp` does.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no finding under `responsive/`.
- [ ] At 320 px there is no sideways scrolling, and nothing is cut off.
- [ ] At 1440 px no half of the screen is empty.
- [ ] Turn the phone: everything is still there.
- [ ] Every action that needs a hover works with a tap too.
