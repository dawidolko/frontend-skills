<!-- Written by tools/docs.mjs from skills/design/fe-color-system/SKILL.md. Change the skill, not this page. -->

# Colour system (`fe-color-system`)

Builds a colour system with roles instead of loose hex values - an OKLCH palette, surfaces, text, borders, action and status colours, WCAG contrast worked out in the source, light and dark themes with color-scheme, and forced colours. Use when picking or changing colours, adding dark mode, fixing contrast or low-contrast findings, or theming a product for several brands.

| | |
| --- | --- |
| Area | Design and UX |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.html` `**/*.jsx` `**/*.tsx` `**/*.vue` `**/*.svelte` `**/*.astro` and more |
| Size (estimated tokens) | 75 always, 840 when used, 1817 and 1565 for the reference |
| Source | [SKILL.md](../../skills/design/fe-color-system/SKILL.md), [colour.md](../../skills/design/fe-color-system/references/colour.md), [example.md](../../skills/design/fe-color-system/references/example.md) |

## What it tells the agent

- Name colours by job (surface, text, border, action, danger), not by hue, in components (design/colour-roles).
- Text needs 4.5:1, large text 3:1 (a11y/contrast-literal); borders of fields, icons and focus rings 3:1 (a11y/non-text-contrast).
- Compute contrast, never guess it: `frontend-skills contrast "#767676" "#fff"`.
- Colour is never the only sign: add a word, an icon or a pattern (a11y/no-color-only).
- One accent, for what can be pressed. Status colours only for status.
- Build steps in OKLCH, where equal lightness looks equally light.
- A dark theme has its own values: dark grey surfaces, lighter raised ones, calmer accents. Never invert.
- Set `color-scheme` with each theme (css/color-scheme-dark, css/light-dark-color-scheme).
- Check each pair in each theme, also hover, disabled, placeholder and text on images.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`design/colour-roles`](../../rules/design/colour-roles/rule.md) | moderate | a person | Each colour has a job; the accent marks what can be pressed, status colours mark status. |
| [`a11y/contrast-literal`](../../rules/a11y/contrast-literal/rule.md) | serious | audit | Text and background colours that one rule sets together reach 4.5:1, or 3:1 for large text. |
| [`css/color-scheme-dark`](../../rules/css/color-scheme-dark/rule.md) | moderate | audit | A site with a dark theme sets color-scheme, so form controls and scrollbars turn dark too. |
| [`a11y/no-color-only`](../../rules/a11y/no-color-only/rule.md) | serious | audit --url | Colour is never the only cue; errors, states, links in text and chart series also differ by text, icon, shape or underline. |
| [`a11y/non-text-contrast`](../../rules/a11y/non-text-contrast/rule.md) | serious | a person | Borders of fields, checkboxes, toggles, focus rings and meaningful icons have at least 3:1 contrast with their neighbours. |
| [`css/light-dark-color-scheme`](../../rules/css/light-dark-color-scheme/rule.md) | moderate | audit | A project that uses light-dark() declares color-scheme (light dark) on :root or in a meta tag, or the dark values never apply. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-color-system
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-color-system/)
