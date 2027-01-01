<!-- Written by tools/docs.mjs from skills/design/fe-dashboards/SKILL.md. Change the skill, not this page. -->

# Dashboards (`fe-dashboards`)

Designs dashboards that lead to a decision - few key figures with a comparison, a layout ordered by question, shared filters, charts and tables that link to the details, live data that does not jump, and fast loading. Use when building an admin panel, analytics page, overview or monitoring screen, a KPI card, or when a dashboard is a wall of equal cards.

| | |
| --- | --- |
| Area | Design and UX |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.html` `**/*.jsx` `**/*.tsx` `**/*.vue` `**/*.svelte` `**/*.astro` |
| Size (estimated tokens) | 76 always, 678 when used, 969 and 1838 for the reference |
| Source | [SKILL.md](../../skills/design/fe-dashboards/SKILL.md), [dashboards.md](../../skills/design/fe-dashboards/references/dashboards.md), [example.md](../../skills/design/fe-dashboards/references/example.md) |

## What it tells the agent

- A dashboard answers three to five questions; write them down and drop what answers none.
- The most important answer stands at the top start and is the largest; not every card has the same size.
- A key figure has a name, a unit, a period, a comparison and a judgement in words (design/kpi-context).
- Problems first: what needs action now comes before what is fine.
- Each figure and chart links to the list behind it.
- One period and one filter bar for the whole page, visible and in the address (ux/filters-visible).
- Data updates in place, with its time, and can be paused (ux/refresh-in-place).
- Panels load and fail on their own (ux/loading-state).
- One accent, status colours only for status, no colourful icon on every card.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`design/kpi-context`](../../rules/design/kpi-context/rule.md) | moderate | a person | A key figure shows what it is compared with, over which period, and whether that is good. |
| [`ux/refresh-in-place`](../../rules/ux/refresh-in-place/rule.md) | moderate | a person | Live data updates in place, shows its age, and never moves what the person is using. |
| [`ux/filters-visible`](../../rules/ux/filters-visible/rule.md) | moderate | a person | Active filters are visible, removable one by one, and kept in the address. |
| [`ux/loading-state`](../../rules/ux/loading-state/rule.md) | moderate | a person | Waiting shows the shape of what comes, keeps the old content when it can, and is announced. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-dashboards
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-dashboards/)
