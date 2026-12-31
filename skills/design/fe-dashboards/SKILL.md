---
name: fe-dashboards
description: Designs dashboards that lead to a decision - few key figures with a comparison, a layout ordered by question, shared filters, charts and tables that link to the details, live data that does not jump, and fast loading. Use when building an admin panel, analytics page, overview or monitoring screen, a KPI card, or when a dashboard is a wall of equal cards.
license: MIT
compatibility: Any agent that reads Agent Skills. The audit command needs Node.js 20 or newer.
metadata:
  title: Dashboards
  area: design
  lane: A
  requires: web
  globs: "**/*.html **/*.jsx **/*.tsx **/*.vue **/*.svelte **/*.astro"
  rules: "design/kpi-context ux/refresh-in-place ux/filters-visible ux/loading-state"
  version: 1.1.0
---

# Dashboards

Read `.frontend-skills/profile.json` and `.frontend-skills/lessons.md` first when they exist; a confirmed lesson wins over this skill.

## Rules

- A dashboard answers three to five questions; write them down and drop what answers none.
- The most important answer stands at the top start and is the largest; not every card has the same size.
- A key figure has a name, a unit, a period, a comparison and a judgement in words (design/kpi-context).
- Problems first: what needs action now comes before what is fine.
- Each figure and chart links to the list behind it.
- One period and one filter bar for the whole page, visible and in the address (ux/filters-visible).
- Data updates in place, with its time, and can be paused (ux/refresh-in-place).
- Panels load and fail on their own (ux/loading-state).
- One accent, status colours only for status, no colourful icon on every card.

## Do this

1. Ask who opens it, how often, and what they do afterwards. A page looked at each morning differs from one on a wall.
2. Write the questions in order and give each one a block: figure, chart or list. Try a sentence first.
3. Lay out by weight: one wide block for the main answer, smaller ones beside it, lists below. Let the grid collapse in reading order.
4. Set default filters so that the first view is already useful, and show the period in words.
5. Load the figures first and heavy charts when they come into view; reserve the space.
6. Let people hide and order blocks only when their work really differs.

## Check

- `frontend-skills review` counts the sizes, colours and radii in use; a calm dashboard needs few of each.
- By hand: look for five seconds, look away, and say what is wrong today. Then try no data, one failing request, 390 pixels, and a tab left open overnight.

## References

- [references/dashboards.md](references/dashboards.md): question to block, anatomy of a key figure, layout grids, filters and periods, live updates, alerts and performance. Read it when you design an overview or admin page.
- [references/example.md](references/example.md): a start page for the morning, bad and good side by side with the reasons, and a checklist to run. Read it before the first change of this kind.
