---
name: fe-design-tokens
description: Structures design tokens that survive a second theme - palette, role and component tiers, names, the DTCG 2025.10 file format, builds to CSS custom properties and Tailwind, themes, deprecation and checks for unknown tokens. Use when creating or cleaning up tokens, CSS variables or a theme file, syncing with Figma, supporting dark mode or several brands, or finding hard-coded values.
license: MIT
compatibility: Any agent that reads Agent Skills. The audit command needs Node.js 20 or newer.
metadata:
  title: Design tokens
  area: design
  lane: A
  requires: web
  globs: "**/*.css **/*.scss **/*.less **/*.tokens.json **/*.tokens"
  rules: "css/token-tiers css/token-typo css/design-tokens css/z-index-scale"
  version: 1.1.0
---

# Design tokens

Read `.frontend-skills/profile.json` and `.frontend-skills/lessons.md` first when they exist; a confirmed lesson wins over this skill.

## Rules

- Components read role tokens (`--action-bg`), role tokens read the palette (`--blue-600`) (css/token-tiers).
- A theme redefines roles only; the palette and the components do not change.
- Use a token that exists; check the name before you write `var()` (css/token-typo).
- A literal that equals a token becomes the token (css/design-tokens).
- Names go from general to special: `color-text-quiet`, `space-4`, `radius-control`. No values and no hues in role names.
- One source file; CSS, Tailwind theme and script constants are built from it, never edited.
- A value used once stays a value; tokens are for decisions that repeat.
- Spacing, sizes, radii, shadows, durations and layers are tokens too (css/z-index-scale).
- Rename in two steps: add the new one, mark the old one deprecated, delete it in the next major version.

## Do this

1. Find the source: `*.tokens.json`, `:root` in a stylesheet, `@theme` in Tailwind 4, a Sass map. `profile.helpers` names it when the tool found it.
2. Take stock with `frontend-skills review`: which literals repeat, which nearly equal ones should merge. No design yet: `frontend-skills design "<brief>"` writes the roles as CSS variables, JSON tokens and a Tailwind theme.
3. Write the palette, then the roles. Test the roles by writing the dark theme: if a component needs an exception, a role is missing.
4. In a project with one stylesheet, plain custom properties are enough. Use the DTCG format when a design tool, several platforms or several brands read the same tokens.
5. Generate the outputs in the build and mark generated files.
6. Record the naming rule as a lesson: `frontend-skills learn --lesson "…" --kind convention`.

## Check

- `npx github:dawidolko/frontend-skills audit` reports literals that equal a token, misspelt names, and `z-index` values outside a scale.
- By hand: switch the theme and look for elements that did not change; search the components for `#` and for palette names.

## References

- [references/tokens.md](references/tokens.md): tiers with names, the DTCG 2025.10 format by example, themes, a Style Dictionary build, Tailwind 4 mapping, registered properties and migration. Read it when you set up, export or restructure tokens.
- [references/example.md](references/example.md): names in three levels, bad and good side by side with the reasons, and a checklist to run. Read it before the first change of this kind.
