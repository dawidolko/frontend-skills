<!-- Written by tools/docs.mjs from skills/accessibility/fe-a11y-visual/SKILL.md. Change the skill, not this page. -->

# Contrast, colour, size and reflow (`fe-a11y-visual`)

Keeps visual design readable and usable to WCAG 2.2 AA as a target - text and UI contrast, no colour-only meaning, 24px targets, reflow at 320px, resize and text spacing, dismissible hover content. Use when choosing colours or design tokens, styling links, buttons, fields, focus rings or tooltips, building a theme or dark mode, or when asked "is this contrast OK".

| | |
| --- | --- |
| Area | Accessibility |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.css` `**/*.scss` `**/*.less` `**/*.html` `**/*.jsx` `**/*.tsx` and more |
| Size (estimated tokens) | 94 always, 1056 when used, 469 and 1747 for the reference |
| Source | [SKILL.md](../../skills/accessibility/fe-a11y-visual/SKILL.md), [example.md](../../skills/accessibility/fe-a11y-visual/references/example.md), [visual.md](../../skills/accessibility/fe-a11y-visual/references/visual.md) |

## What it tells the agent

- Text contrast is at least 4.5:1; large text (24px, or 18.5px bold) at least 3:1; 4.49 fails (a11y/color-contrast).
- Field borders, checkboxes, toggles, focus rings and meaningful icons reach 3:1 against their neighbours (a11y/non-text-contrast).
- Colour is never the only cue: errors get text and an icon, links in text get an underline (a11y/no-color-only).
- Pointer targets are at least 24 by 24 CSS px, or spaced 24px apart (a11y/target-size).
- Layouts reflow at 320px wide with no sideways scrolling, except tables, maps and code (a11y/reflow).
- Text survives the WCAG spacing overrides: no fixed heights with `overflow: hidden` on text (a11y/text-spacing).
- Do not set the root font size in px; size type in `rem` (a11y/font-size-relative).
- Hover and focus popups close with Escape, can be hovered, and never time out (a11y/hover-content-dismissible).
- Never block zoom in the viewport meta tag (a11y/zoom-not-blocked); never use images of text.
- Respect `prefers-reduced-motion` and `prefers-color-scheme`; test both themes for every rule above.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`a11y/color-contrast`](../../rules/a11y/color-contrast/rule.md) | serious | audit --url | Text has a contrast ratio of at least 4.5:1 with its background; large text (24px, or 18.5px bold) at least 3:1. |
| [`a11y/non-text-contrast`](../../rules/a11y/non-text-contrast/rule.md) | serious | a person | Borders of fields, checkboxes, toggles, focus rings and meaningful icons have at least 3:1 contrast with their neighbours. |
| [`a11y/no-color-only`](../../rules/a11y/no-color-only/rule.md) | serious | audit --url | Colour is never the only cue; errors, states, links in text and chart series also differ by text, icon, shape or underline. |
| [`a11y/target-size`](../../rules/a11y/target-size/rule.md) | serious | audit --url | Pointer targets are at least 24 by 24 CSS pixels, or spaced so a 24px circle on each does not touch another target. |
| [`a11y/reflow`](../../rules/a11y/reflow/rule.md) | serious | a person | At 320 CSS pixels wide (400% zoom) content reflows into one column with no horizontal scrolling, except tables, maps and similar. |
| [`a11y/text-spacing`](../../rules/a11y/text-spacing/rule.md) | serious | audit --url | Text survives line height 1.5, paragraph spacing 2em, letter spacing 0.12em and word spacing 0.16em without being cut off. |
| [`a11y/font-size-relative`](../../rules/a11y/font-size-relative/rule.md) | minor | audit | The root font size is not set in pixels, so text follows the reader's default size; use rem for type. |
| [`a11y/hover-content-dismissible`](../../rules/a11y/hover-content-dismissible/rule.md) | moderate | a person | Tooltips and popups shown on hover or focus close with Escape, stay while the pointer moves onto them, and do not vanish on a timer. |
| [`a11y/focus-forced-colors`](../../rules/a11y/focus-forced-colors/rule.md) | moderate | audit | A focus style made only of box-shadow keeps a transparent outline, so it survives forced colours. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-a11y-visual
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-a11y-visual/)
