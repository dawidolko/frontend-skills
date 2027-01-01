<!-- Written by tools/docs.mjs from skills/design/fe-typography/SKILL.md. Change the skill, not this page. -->

# Typography (`fe-typography`)

Sets type that is easy to read and shows structure - a small scale of sizes, line height, line length, weights, typeface choice and pairing, balanced headings, tabular figures and type for several languages. Use when choosing fonts or sizes, building a type scale, setting an article, a table or a form, or when text looks cramped, flat or hard to read.

| | |
| --- | --- |
| Area | Design and UX |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.html` `**/*.jsx` `**/*.tsx` `**/*.vue` `**/*.svelte` `**/*.astro` and more |
| Size (estimated tokens) | 74 always, 837 when used, 1221 and 1490 for the reference |
| Source | [SKILL.md](../../skills/design/fe-typography/SKILL.md), [example.md](../../skills/design/fe-typography/references/example.md), [typography.md](../../skills/design/fe-typography/references/typography.md) |

## What it tells the agent

- Five to seven sizes with visible steps, as named tokens in `rem` (design/type-scale, a11y/font-size-relative).
- Body text is 16px or more; nothing is below 12px (design/tiny-text).
- Line height is about 1.5 for running text and 1.1 to 1.25 for large headings, without a unit (design/line-height).
- Running text is 45 to 80 characters wide: `max-inline-size: 65ch` (design/measure).
- Align text to the start; never justify it (a11y/justified-text).
- One typeface with several weights, or two that clearly differ; three is a mistake.
- Load only the weights you use, and never let the browser fake a bold or an italic.
- `text-wrap: balance` on headings, `text-wrap: pretty` on paragraphs as an extra.
- Numbers that are compared use `font-variant-numeric: tabular-nums`.
- Capitals only for short labels, set in CSS with a little letter spacing.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`design/type-scale`](../../rules/design/type-scale/rule.md) | moderate | a person | Text uses a small set of sizes with visible steps, usually five to seven. |
| [`design/measure`](../../rules/design/measure/rule.md) | moderate | a person | Lines of running text are 45 to 80 characters long. |
| [`design/tiny-text`](../../rules/design/tiny-text/rule.md) | moderate | audit | No interface text is smaller than 12px; body text starts at 16px. |
| [`design/line-height`](../../rules/design/line-height/rule.md) | minor | audit | Body text has a line height of about 1.5; tight values are for headings. |
| [`a11y/justified-text`](../../rules/a11y/justified-text/rule.md) | minor | audit | Body text is aligned to the start, not justified. |
| [`a11y/font-size-relative`](../../rules/a11y/font-size-relative/rule.md) | minor | audit | The root font size is not set in pixels, so text follows the reader's default size; use rem for type. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-typography
```

It works together with [`fe-fonts`](fe-fonts.md).

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-typography/)
