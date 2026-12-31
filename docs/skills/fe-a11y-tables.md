<!-- Written by tools/docs.mjs from skills/accessibility/fe-a11y-tables/SKILL.md. Change the skill, not this page. -->

# Data tables (`fe-a11y-tables`)

Builds data tables that screen readers can navigate and small screens can show (WCAG 2.2 AA as a target) - th with scope, captions, sortable headers with aria-sort, responsive scroll containers, and when a table should be a list or a grid. Use when rendering tabular data, a pricing or comparison table, a data grid or an admin list in any stack, or when asked "make this table accessible".

| | |
| --- | --- |
| Area | Accessibility |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.html` `**/*.jsx` `**/*.tsx` `**/*.vue` `**/*.svelte` `**/*.astro` and more |
| Size (estimated tokens) | 92 always, 910 when used, 480 and 1043 for the reference |
| Source | [SKILL.md](../../skills/accessibility/fe-a11y-tables/SKILL.md), [example.md](../../skills/accessibility/fe-a11y-tables/references/example.md), [tables.md](../../skills/accessibility/fe-a11y-tables/references/tables.md) |

## What it tells the agent

- Header cells are `<th>`, with `scope="col"` or `scope="row"`; never bold `<td>` (a11y/table-headers).
- Every data table has a name: `<caption>` or `aria-labelledby` (a11y/table-caption).
- Sortable headers hold a `<button>`; `aria-sort` is on the sorted column only (a11y/table-sort).
- A wide table scrolls inside a container with `tabindex="0"`, `role="region"` and a label (a11y/scrollable-region-focusable).
- The page around it reflows at 320px; only the table scrolls (a11y/reflow).
- Use a table for data with rows and columns, never for layout; layout tables get `role="presentation"`.
- Keep the native table semantics: do not set `display: block` or `grid` on `table`, `tr` or `td` without restoring roles.
- Use `role="grid"` only for spreadsheet-like editing with arrow-key navigation; a list of records is a table.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`a11y/table-headers`](../../rules/a11y/table-headers/rule.md) | serious | audit | Data tables mark their header cells with th (with scope when needed); layout tables carry role="presentation". |
| [`a11y/table-caption`](../../rules/a11y/table-caption/rule.md) | minor | a person | A data table has a name, from a caption element or aria-labelledby pointing at the heading above it. |
| [`a11y/table-sort`](../../rules/a11y/table-sort/rule.md) | moderate | a person | Sortable columns use a button inside the th, and aria-sort only on the header of the column that is sorted. |
| [`a11y/scrollable-region-focusable`](../../rules/a11y/scrollable-region-focusable/rule.md) | serious | audit --url | A scrolling region with no focusable content inside can itself take focus (tabindex="0") and has a name. |
| [`a11y/reflow`](../../rules/a11y/reflow/rule.md) | serious | a person | At 320 CSS pixels wide (400% zoom) content reflows into one column with no horizontal scrolling, except tables, maps and similar. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-a11y-tables
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-a11y-tables/)
