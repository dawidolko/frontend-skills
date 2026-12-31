# Worked example: a panel that opens, with the right state

The task: "Add filters that open and close above the list." The first version has a lot of ARIA and still says little.

## Bad

```html
<div role="button" aria-label="button" aria-expanded="open" aria-controls="filters">Filters</div>
<div id="filter-panel" aria-hidden="true">
  <button type="button">Clear filters</button>
</div>
```

The audit reports `a11y/aria-hidden-focusable`, `a11y/prefer-native-element`.

## Good

```html
<button type="button" aria-expanded="false" aria-controls="filter-panel">Filters</button>
<div id="filter-panel" hidden>
  <button type="button">Clear filters</button>
</div>
```

## Why

- A `button` brings focus, Enter, Space and the role. `role="button"` brings only the role.
- `aria-label="button"` replaced the visible word, so a voice user who says "Filters" got nothing.
- `aria-expanded` takes `true` or `false`. Any other value counts as no state.
- `aria-hidden` left the inner button in the tab order: focus on something that is not announced. `hidden` removes both.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `a11y/aria-` finding.
- [ ] For each `role` you wrote, no HTML element has that role already.
- [ ] Each `aria-controls` and `aria-labelledby` names an `id` that exists once.
- [ ] The script changes `aria-expanded` and `hidden` in the same place, so they cannot disagree.
