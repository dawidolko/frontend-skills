<!-- Written by tools/docs.mjs from skills/design/fe-data-tables/SKILL.md. Change the skill, not this page. -->

# Data tables (`fe-data-tables`)

Builds data tables people can compare, sort, select and use on a phone - column choice and alignment, numbers, sticky headers, sorting, row actions, bulk selection, pagination, long lists and TanStack Table 9. Use when building or fixing a table, data grid, order list or admin list, or when a table is slow, too wide or hard to read.

| | |
| --- | --- |
| Area | Design and UX |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.html` `**/*.jsx` `**/*.tsx` `**/*.vue` `**/*.svelte` `**/*.astro` |
| Size (estimated tokens) | 74 always, 704 when used, 1945 and 1429 for the reference |
| Source | [SKILL.md](../../skills/design/fe-data-tables/SKILL.md), [example.md](../../skills/design/fe-data-tables/references/example.md), [tables.md](../../skills/design/fe-data-tables/references/tables.md) |

## What it tells the agent

- Rows and columns that people compare are a `<table>` with `<th scope>` and a caption (a11y/table-headers); a list of things is a list.
- The first column names the row and links to it; the most needed columns follow.
- Numbers align to the end with tabular figures; text to the start; never center (design/numeric-align).
- Sort with a button in the header and `aria-sort` on one `<th>`.
- Actions of a row are visible or in one menu named after the row.
- Selection has a header checkbox, a count, and says whether it covers the page or all results.
- Sort, filters and page live in the address.
- A wide table scrolls inside a named, focusable region; nothing is hidden silently.
- Page long lists; render only visible rows when one scroll is a must (perf/virtualize-long-lists).

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`design/numeric-align`](../../rules/design/numeric-align/rule.md) | moderate | a person | Numbers in a column are aligned to the end, with tabular figures and one precision. |
| [`perf/virtualize-long-lists`](../../rules/perf/virtualize-long-lists/rule.md) | moderate | a person | A list of many hundred rows is paged, or renders only the rows in view. |
| [`a11y/table-headers`](../../rules/a11y/table-headers/rule.md) | serious | audit | Data tables mark their header cells with th (with scope when needed); layout tables carry role="presentation". |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-data-tables
```

It works together with [`fe-ui-states`](fe-ui-states.md).

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-data-tables/)
