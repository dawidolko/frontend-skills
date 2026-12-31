# Worked example: names in three levels

The task: "Put our colours into tokens."

## Bad

```css
:root { --blue: #0b57d0; --blue-2: #0b57d0; --button-blue-new: #0b57d0; }
.button { background: var(--blu); }
.link { color: #0b57d0; }
```

The audit reports `css/design-tokens`. A person or the agent checks `css/token-tiers`.

## Good

```css
:root {
  --blue-600: #0b57d0;
  --action: var(--blue-600);
  --on-action: #ffffff;
}
.button { background: var(--action); color: var(--on-action); }
.link { color: var(--action); }
```

## Why

- `--blue` says what it looks like today. `--action` says when to use it, and survives a new brand colour.
- Three names for one value mean that a change reaches a third of the places.
- `var(--blu)` has a typing mistake. CSS says nothing and the button has no colour.
- The raw value has a name of its own, but components use only the second level.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `css/token-typo` and no `css/design-tokens`.
- [ ] Change `--blue-600`: every action on the page changes, and nothing else.
- [ ] Each token is used at least once. One that is not is removed.
- [ ] Design files and code use the same names, for example through `tokens.json`.
