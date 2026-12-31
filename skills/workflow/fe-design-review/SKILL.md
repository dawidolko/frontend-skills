---
name: fe-design-review
description: Reviews the look and use of a finished screen - runs the review command, measures how many sizes, colours and distances the code uses, looks at pictures at two widths, and writes a short ranked list of fixes. Use when asked to review, critique or polish a design, before a screen ships, after generating UI, or when a page looks generic, crowded or inconsistent.
license: MIT
compatibility: Any agent that reads Agent Skills. Needs Node.js 20 or newer to run the command.
metadata:
  title: Design review
  area: workflow
  lane: W
  requires: web
  globs: "**/*.html **/*.jsx **/*.tsx **/*.vue **/*.svelte **/*.astro **/*.css **/*.scss"
  rules: "design/one-primary design/spacing-scale design/type-scale design/own-direction ux/empty-state"
  version: 1.1.0
---

# Design review

Read `.frontend-skills/profile.json` and `.frontend-skills/lessons.md` first when they exist; a confirmed lesson wins over this rule.

## Rules

- Look first, then measure, then judge. Never review a design from its code alone.
- Judge against the goal of the page and the product's own look, not against taste.
- One main action, a clear order, one scale for distances and one for type (design/one-primary, design/spacing-scale, design/type-scale).
- Say what works, and keep it.
- Each remark has a place, a reason and a fix; at most seven, the most important first.
- Missing states count more than a wrong radius (ux/empty-state).
- Keep the look of the product. A new direction only when the person asks for it (design/own-direction).
- Do not change anything before the person has seen the list, unless they asked for the fixes.

## Do this

1. Ask or read: who uses the page, what do they do first? Without an answer write your assumption on top.
2. Run `npx github:dawidolko/frontend-skills review <path>`. Note the outliers and the "stock look" signals.
3. Take pictures at 390 and 1440 pixels, light and dark, in a headless browser. Look at them, also blurred.
4. Go through the list in the reference: first impression, order, type, space, colour, states, words, movement, phone.
5. Read the skill of the area for each doubtful point: `fe-ui-craft`, `fe-typography`, `fe-color-system`, `fe-ui-states`, `fe-form-ux`, `fe-microcopy`.
6. Write the report; after a yes, fix from the top and take the pictures again.

## Check

- `review` after the fixes shows fewer distinct values, not more; `audit --changed` is clean.
- Compare the pictures before and after side by side: the first thing you see is now the right one.

## References

- [references/design-review.md](references/design-review.md): the review list with questions, how to read the numbers of the review command, the form of the report with an example, and typical wrong advice. Read it before you write a review.
- [references/example.md](references/example.md): from "it looks off" to five lines, bad and good side by side with the reasons, and a checklist to run. Read it before the first change of this kind.
