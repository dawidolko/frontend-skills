<!-- Written by tools/docs.mjs from skills/design/fe-design-tokens/SKILL.md. Change the skill, not this page. -->

# Design tokens (`fe-design-tokens`)

Structures design tokens that survive a second theme - palette, role and component tiers, names, the DTCG 2025.10 file format, builds to CSS custom properties and Tailwind, themes, deprecation and checks for unknown tokens. Use when creating or cleaning up tokens, CSS variables or a theme file, syncing with Figma, supporting dark mode or several brands, or finding hard-coded values.

| | |
| --- | --- |
| Area | Design and UX |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.css` `**/*.scss` `**/*.less` `**/*.tokens.json` `**/*.tokens` |
| Size (estimated tokens) | 87 always, 793 when used, 1085 and 1474 for the reference |
| Source | [SKILL.md](../../skills/design/fe-design-tokens/SKILL.md), [example.md](../../skills/design/fe-design-tokens/references/example.md), [tokens.md](../../skills/design/fe-design-tokens/references/tokens.md) |

## What it tells the agent

- Components read role tokens (`--action-bg`), role tokens read the palette (`--blue-600`) (css/token-tiers).
- A theme redefines roles only; the palette and the components do not change.
- Use a token that exists; check the name before you write `var()` (css/token-typo).
- A literal that equals a token becomes the token (css/design-tokens).
- Names go from general to special: `color-text-quiet`, `space-4`, `radius-control`. No values and no hues in role names.
- One source file; CSS, Tailwind theme and script constants are built from it, never edited.
- A value used once stays a value; tokens are for decisions that repeat.
- Spacing, sizes, radii, shadows, durations and layers are tokens too (css/z-index-scale).
- Rename in two steps: add the new one, mark the old one deprecated, delete it in the next major version.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`css/token-tiers`](../../rules/css/token-tiers/rule.md) | moderate | a person | Components use tokens named after a role; raw palette values stay behind them. |
| [`css/token-typo`](../../rules/css/token-typo/rule.md) | serious | audit | A var() without a fallback names a custom property that the project defines. |
| [`css/design-tokens`](../../rules/css/design-tokens/rule.md) | minor | audit | Colours and spacing come from the project's tokens (custom properties or variables); a literal that has a token, or repeats, is a finding. |
| [`css/z-index-scale`](../../rules/css/z-index-scale/rule.md) | minor | audit | z-index values come from a named scale (custom properties or Sass variables), not ad hoc numbers such as 999 or 9999. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-design-tokens
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-design-tokens/)
