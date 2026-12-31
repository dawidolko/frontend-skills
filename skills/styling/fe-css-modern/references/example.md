# Worked example: dark colours without a second stylesheet

The task: "Support dark mode, and mark a card with a wrong field."

## Bad

```css
.card { background: light-dark(#ffffff, #16151a); }
.card:has() { border-color: #9b1c1c; }
.card {
  &__title { font-weight: 700; }
}
```

The audit reports `css/nesting-no-concat`, `css/light-dark-color-scheme`.

## Good

```css
:root { color-scheme: light dark; }
.card { background: light-dark(#ffffff, #16151a); }
.card:has(:user-invalid) { border-color: light-dark(#9b1c1c, #ffb8b8); }
.card-title { font-weight: 700; }
```

## Why

- `light-dark()` looks at `color-scheme`. Without it the first colour is used always, and the fields and scrollbars stay light.
- `:has()` without an argument is not valid, so the browser drops the whole rule.
- CSS nesting does not glue names together as Sass does: `&__title` is a mistake in CSS.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `css/light-dark-color-scheme` and no `css/nesting-no-concat`.
- [ ] For each new feature you know its Baseline status, and what an older browser shows instead.
- [ ] A feature that is not widely available stands inside `@supports`, and the page works without it.
- [ ] Switch the system between light and dark with the page open: everything follows.
