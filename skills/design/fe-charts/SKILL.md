---
name: fe-charts
description: Chooses and builds charts that answer a question - line, bar, scatter or just a number, honest axes, direct labels, colours that work for everyone, small screens, a text and table alternative, and the right library. Use when adding a chart, graph, sparkline or data visualisation, choosing between Chart.js, Recharts, D3, ECharts or Plot, or when a chart is confusing or inaccessible.
license: MIT
compatibility: Any agent that reads Agent Skills. The audit command needs Node.js 20 or newer.
metadata:
  title: Charts
  area: design
  lane: A
  requires: web
  globs: "**/*.html **/*.jsx **/*.tsx **/*.vue **/*.svelte **/*.astro"
  rules: "design/chart-type design/chart-direct-labels a11y/chart-alternative"
  version: 1.0.1
---

# Charts

Read `.frontend-skills/profile.json` and `.frontend-skills/lessons.md` first when they exist; a confirmed lesson wins over this skill.

## Rules

- Write the finding as a sentence first; it becomes the title of the chart.
- The question chooses the form: time is a line, comparison is sorted bars, one number is a number (design/chart-type).
- Bars start at zero. No 3D, no second axis, no pie with more than a few parts.
- Label the series on the chart, not in a legend (design/chart-direct-labels).
- Series differ in more than colour, with 3:1 against the background.
- Offer the finding as text and the data as a table (a11y/chart-alternative).
- What a tooltip shows is also reachable with the keyboard and by touch, or it stands in the table.
- Few grid lines, few ticks, units in the title, numbers formatted for the locale.
- Load the chart library only where a chart is.

## Do this

1. Ask for the question, the data (how many series, how many points, gaps, negative values) and where it will be read. `frontend-skills search chart share` names a form, its limit and the usual wrong choice.
2. Try the smallest form: a sentence, a number with a comparison, a table with bars in the cells. A chart only when the shape of the data is the message.
3. Choose the library the project has. For a new one see the table in the reference.
4. Take colours from the roles: one accent for what matters, greys for context; then categorical colours in a fixed order.
5. Build the figure: title with the finding, the drawing, the source, the table in `<details>`.
6. Handle no data, one point, missing days, an extreme value and a container of 320 pixels.

## Check

- Look at it in greyscale, in the dark theme, at 320 pixels, and read it with a screen reader. `frontend-skills contrast` checks a line colour against the surface.
- Cover the chart and read title and text: is the message still there? Cover the text: does the chart show the same message?

## References

- [references/charts.md](references/charts.md): from question to chart, axes and scales, colour for series, an accessible figure, a bar chart without a library, and a comparison of libraries. Read it when you build or review a chart.
- [references/example.md](references/example.md): sales of four months, bad and good side by side with the reasons, and a checklist to run. Read it before the first change of this kind.
