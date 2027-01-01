<!-- Written by tools/docs.mjs from skills/design/fe-charts/SKILL.md. Change the skill, not this page. -->

# Charts (`fe-charts`)

Chooses and builds charts that answer a question - line, bar, scatter or just a number, honest axes, direct labels, colours that work for everyone, small screens, a text and table alternative, and the right library. Use when adding a chart, graph, sparkline or data visualisation, choosing between Chart.js, Recharts, D3, ECharts or Plot, or when a chart is confusing or inaccessible.

| | |
| --- | --- |
| Area | Design and UX |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.html` `**/*.jsx` `**/*.tsx` `**/*.vue` `**/*.svelte` `**/*.astro` |
| Size (estimated tokens) | 83 always, 740 when used, 1205 and 1840 for the reference |
| Source | [SKILL.md](../../skills/design/fe-charts/SKILL.md), [charts.md](../../skills/design/fe-charts/references/charts.md), [example.md](../../skills/design/fe-charts/references/example.md) |

## What it tells the agent

- Write the finding as a sentence first; it becomes the title of the chart.
- The question chooses the form: time is a line, comparison is sorted bars, one number is a number (design/chart-type).
- Bars start at zero. No 3D, no second axis, no pie with more than a few parts.
- Label the series on the chart, not in a legend (design/chart-direct-labels).
- Series differ in more than colour, with 3:1 against the background.
- Offer the finding as text and the data as a table (a11y/chart-alternative).
- What a tooltip shows is also reachable with the keyboard and by touch, or it stands in the table.
- Few grid lines, few ticks, units in the title, numbers formatted for the locale.
- Load the chart library only where a chart is.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`design/chart-type`](../../rules/design/chart-type/rule.md) | moderate | a person | The form of a chart follows the question; bars start at zero. |
| [`design/chart-direct-labels`](../../rules/design/chart-direct-labels/rule.md) | moderate | a person | Series are labelled on the chart and differ in more than colour. |
| [`a11y/chart-alternative`](../../rules/a11y/chart-alternative/rule.md) | serious | a person | A chart has a short name, a text that states its finding, and its data as a table. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-charts
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-charts/)
