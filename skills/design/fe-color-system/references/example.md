# Worked example: colours with jobs

The task: "Add dark mode to the notice."

## Bad

```css
.notice { background: #fff3cd; color: #c79100; border-left: 4px solid #c79100; }
@media (prefers-color-scheme: dark) {
  .notice { background: #000000; color: #c79100; }
}
```

The audit reports `a11y/contrast-literal`, `css/color-scheme-dark`, `css/design-tokens`. A person or the agent checks `design/colour-roles`, `a11y/non-text-contrast`.

## Good

```css
:root { color-scheme: light dark; --warn-paper: #fff3cd; --warn-ink: #5c4300; --warn-line: #a87b00; }
@media (prefers-color-scheme: dark) {
  :root { --warn-paper: #2e2609; --warn-ink: #f5dc94; --warn-line: #b8922e; }
}
.notice { border-left: 4px solid var(--warn-line); background: var(--warn-paper); color: var(--warn-ink); }
```

## Why

- `#c79100` on the pale yellow has 2.5:1. Text needs 4.5:1. A colour that is good for a line is rarely good for text.
- The names say the job: paper, ink, line. Dark mode changes the values, and no component has to know.
- Black behind a coloured text glares. The dark paper keeps a little of the yellow.
- `color-scheme` turns the fields, the scrollbars and the default colours dark as well.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills contrast "#5c4300" "#fff3cd"` passes, and so does the dark pair.
- [ ] Each role has a value in both themes.
- [ ] A warning is not only yellow: it has a word or an icon.
- [ ] `npx github:dawidolko/frontend-skills review` shows no colour that differs from a token by a hair.
