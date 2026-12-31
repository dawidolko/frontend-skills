# Worked example: a search bar at the bottom of a phone

The task: "Keep the search field in reach of the thumb."

## Bad

```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<style>
  .bar { position: fixed; bottom: 0; left: 0; right: 0; }
  .bar input { font-size: 14px; }
  .bar button { width: 24px; height: 24px; }
</style>
<form class="bar" action="/search">
  <input type="search" name="q" aria-label="Search">
  <button type="submit" aria-label="Find"></button>
</form>
```

The audit reports `responsive/input-zoom`, `responsive/safe-area`, `css/rem-units`. A person or the agent checks `a11y/target-size`.

## Good

```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<style>
  .bar { position: fixed; bottom: 0; left: 0; right: 0; padding: 0.75rem 1rem calc(0.75rem + env(safe-area-inset-bottom)); }
  .bar input { font-size: 1rem; }
  .bar button { min-width: 3rem; min-height: 3rem; }
</style>
<form class="bar" action="/search">
  <input type="search" name="q" aria-label="Search" enterkeyhint="search">
  <button type="submit" aria-label="Find"></button>
</form>
```

## Why

- Safari on iOS zooms the page into a field smaller than 16 px, and the person has to zoom out again.
- With `viewport-fit=cover` the bar went under the line for the home gesture. `env(safe-area-inset-bottom)` lifts it.
- A thumb covers about 44 px. Smaller targets next to the edge are missed.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `responsive/input-zoom` and no `responsive/safe-area`.
- [ ] Open the keyboard: the field with the focus is visible.
- [ ] Everything that can be dragged or swiped also has a button.
- [ ] Tried on a real phone, or at least in the device mode with touch.
