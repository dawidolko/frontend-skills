---
name: fe-typography
description: Sets type that is easy to read and shows structure - a small scale of sizes, line height, line length, weights, typeface choice and pairing, balanced headings, tabular figures and type for several languages. Use when choosing fonts or sizes, building a type scale, setting an article, a table or a form, or when text looks cramped, flat or hard to read.
license: MIT
compatibility: Any agent that reads Agent Skills. The audit command needs Node.js 20 or newer.
metadata:
  title: Typography
  area: design
  lane: A
  requires: web
  globs: "**/*.html **/*.jsx **/*.tsx **/*.vue **/*.svelte **/*.astro **/*.css **/*.scss"
  rules: "design/type-scale design/measure design/tiny-text design/line-height a11y/justified-text a11y/font-size-relative"
  version: 1.1.0
---

# Typography

Read `.frontend-skills/profile.json` and `.frontend-skills/lessons.md` first when they exist; a confirmed lesson wins over this skill.

## Rules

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

## Do this

1. Find the scale the project has: tokens, the Tailwind theme, or the sizes `frontend-skills review` lists. Extend it before you invent one. No fonts chosen: `frontend-skills search type editorial` lists pairings of free fonts with Polish signs.
2. Set body text first (size, line height, measure, colour), then the headings from the scale.
3. Give each level one job: page title, section, group, body, note. Two levels that look alike become one.
4. Check the typeface: does it have the letters of every language of the product (Polish `ł ż`, German `ß`, Vietnamese), the weights you need and tabular figures?
5. Make sizes fluid only for display text, with `clamp()` that contains a `rem` part, so zoom keeps working.
6. Load the files as `fe-fonts` describes.

## Check

- `npx github:dawidolko/frontend-skills audit --changed` reports text below 12px, tight body lines, justified text and font sizes in `px`; `review` lists all sizes with their counts.
- By hand: read one full paragraph aloud from the phone; zoom the page to 200 percent; look at a heading with a 30-letter word.

## References

- [references/typography.md](references/typography.md): scale recipes, line height and measure, pairing and fallbacks, OpenType features, languages, and a table of typical faults. Read it when you set up or repair the type of a project.
- [references/example.md](references/example.md): a page that is pleasant to read, bad and good side by side with the reasons, and a checklist to run. Read it before the first change of this kind.
