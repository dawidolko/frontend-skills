---
name: fe-ui-craft
description: Gives a screen clear hierarchy, consistent spacing and a look of its own - one main action, grouping by distance, alignment, real content, restrained decoration and none of the stock look of generated pages. Use when building or polishing a page, a landing page, a card or a panel, or when a design looks generic, crowded, unfinished or "made by AI".
license: MIT
compatibility: Any agent that reads Agent Skills. The audit command needs Node.js 20 or newer.
metadata:
  title: Visual craft
  area: design
  lane: A
  requires: web
  globs: "**/*.html **/*.jsx **/*.tsx **/*.vue **/*.svelte **/*.astro **/*.css **/*.scss"
  rules: "design/one-primary design/spacing-scale design/own-direction design/placeholder-copy design/emoji-icon"
  version: 1.0.1
---

# Visual craft

Read `.frontend-skills/profile.json` and `.frontend-skills/lessons.md` first when they exist; a confirmed lesson wins over this skill.

## Rules

- Write three sentences first: who comes, what they do first, what is special here. Type, colour and layout follow from them (design/own-direction).
- One main action per view looks like a button; the others are quieter (design/one-primary).
- Related things stand close, unrelated ones at least twice as far apart, all from one scale (design/spacing-scale).
- Make importance with size, weight, colour and space, but change one or two at a time.
- Align to few edges; start-align text, and center only short, single blocks.
- Real words, real data, real pictures; try the longest and the missing value (design/placeholder-copy).
- Icons come from the project's set, never emoji (design/emoji-icon).
- Decoration needs a reason: no gradient text, glass, glow or icon tile that says nothing.
- Fewer boxes: separate with space first, then a line, then a background, a shadow last.
- Look at the result at 390 and 1440 pixels before you call it done.

## Do this

1. Look before you draw: open two existing screens of the product and note their type sizes, spacing, radii and tone. `npx github:dawidolko/frontend-skills review` lists what the code uses. No look yet: `npx github:dawidolko/frontend-skills design "<what, how it feels, for whom>"` writes a direction with reasons, tokens and `DESIGN.md`; read that file before every page.
2. Write the three sentences (audience, first action, what is special) and ask the person when you cannot answer them.
3. Rank the content: one first thing, two or three second things, the rest. Build the plain HTML in that order.
4. Lay it out in grey with spacing only. When the ranking is not visible without colour, colour will not repair it.
5. Add type, then colour, then one characteristic detail that comes from the subject. Remove one decoration afterwards.
6. Fill it with difficult content: a 40-character name, no picture, 0 and 1,000 items, a long language.

## Check

- `npx github:dawidolko/frontend-skills review` shows the number of font sizes, distances, radii and colours, the outliers, and the "stock look" signals it found.
- `audit --changed` reports placeholder text and emoji used as icons.
- By hand: blur your eyes or the screenshot. The main action and the heading are still the first two things you see.

## References

- [references/craft.md](references/craft.md): hierarchy, spacing, alignment, depth, the signs of a stock look with alternatives, and a review list for a finished screen. Read it when you design a new screen or judge an existing one.
- [references/example.md](references/example.md): a card with one thing to do, bad and good side by side with the reasons, and a checklist to run. Read it before the first change of this kind.
