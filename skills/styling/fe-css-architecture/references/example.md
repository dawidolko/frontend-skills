# Worked example: a button from the tokens

The task: "Add a button for the main action." The project already has tokens in `:root`.

## Bad

```css
:root { --accent: #005e55; --space-3: 0.75rem; --layer-menu: 20; }
#save { background: #005e55 !important; padding: 13px 27px; font-size: 15px; line-height: 20px; z-index: 9999; }
```

The audit reports `css/design-tokens`, `css/no-id-selectors`, `css/no-important`, `css/rem-units`, `css/unitless-line-height`, `css/z-index-scale`.

## Good

```css
:root { --accent: #005e55; --on-accent: #ffffff; --space-3: 0.75rem; --space-5: 1.5rem; --layer-menu: 20; }
.button { padding: var(--space-3) var(--space-5); background: var(--accent); color: var(--on-accent); font-size: 1rem; line-height: 1.4; }
```

## Why

- The same colour written again does not change when the token changes.
- `#save` and `!important` win over everything. The next person needs an even stronger selector.
- 13 and 27 px fit no step of the scale, so the button looks a little wrong next to everything else.
- `z-index: 9999` starts a race. This button lies on nothing and needs none.
- A line height in pixels does not grow with the text.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `css/design-tokens` and no `css/no-important`.
- [ ] Each colour, space and size comes from a token, or you can say why it does not.
- [ ] One class is enough to change the look of the element.
- [ ] `npx github:dawidolko/frontend-skills review` counts no new value that is close to an old one.
