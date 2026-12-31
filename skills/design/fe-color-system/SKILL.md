---
name: fe-color-system
description: Builds a colour system with roles instead of loose hex values - an OKLCH palette, surfaces, text, borders, action and status colours, WCAG contrast worked out in the source, light and dark themes with color-scheme, and forced colours. Use when picking or changing colours, adding dark mode, fixing contrast or low-contrast findings, or theming a product for several brands.
license: MIT
compatibility: Any agent that reads Agent Skills. The audit command needs Node.js 20 or newer.
metadata:
  title: Colour system
  area: design
  lane: A
  requires: web
  globs: "**/*.html **/*.jsx **/*.tsx **/*.vue **/*.svelte **/*.astro **/*.css **/*.scss"
  rules: "design/colour-roles a11y/contrast-literal css/color-scheme-dark a11y/no-color-only a11y/non-text-contrast css/light-dark-color-scheme"
  version: 1.1.0
---

# Colour system

Read `.frontend-skills/profile.json` and `.frontend-skills/lessons.md` first when they exist; a confirmed lesson wins over this skill.

## Rules

- Name colours by job (surface, text, border, action, danger), not by hue, in components (design/colour-roles).
- Text needs 4.5:1, large text 3:1 (a11y/contrast-literal); borders of fields, icons and focus rings 3:1 (a11y/non-text-contrast).
- Compute contrast, never guess it: `frontend-skills contrast "#767676" "#fff"`.
- Colour is never the only sign: add a word, an icon or a pattern (a11y/no-color-only).
- One accent, for what can be pressed. Status colours only for status.
- Build steps in OKLCH, where equal lightness looks equally light.
- A dark theme has its own values: dark grey surfaces, lighter raised ones, calmer accents. Never invert.
- Set `color-scheme` with each theme (css/color-scheme-dark, css/light-dark-color-scheme).
- Check each pair in each theme, also hover, disabled, placeholder and text on images.

## Do this

1. List the colours in use with `frontend-skills review`; merge the ones that nobody can tell apart. Nothing there yet: `frontend-skills design "<brief>"` writes a measured system for both themes, with `--brand "#0b5fff"` around a colour you must keep.
2. Write the roles (reference: twelve are enough for most products) and map each to a palette step per theme.
3. Check text on every surface it can stand on with `contrast`; repair the palette step, not the single component.
4. Add the dark theme by redefining the roles only. Follow the system by default, let people choose, and remember the choice.
5. Set `color-scheme`, `accent-color` as an extra, and `<meta name="theme-color">` for both schemes.
6. Look at the page in greyscale and in forced colours (emulation in the DevTools Rendering panel).

## Check

- `npx github:dawidolko/frontend-skills audit --changed` works out the contrast of pairs written in one rule and finds a dark theme without `color-scheme`. `audit --url` checks the rendered page with axe-core.
- By hand: every state in both themes; charts, badges and links inside text.

## References

- [references/colour.md](references/colour.md): palette recipe in OKLCH, a table of roles with values for two themes, contrast numbers, dark mode wiring without a flash, and forced colours. Read it when you create or repair a palette or a dark theme.
- [references/example.md](references/example.md): colours with jobs, bad and good side by side with the reasons, and a checklist to run. Read it before the first change of this kind.
