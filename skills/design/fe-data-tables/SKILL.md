---
name: fe-data-tables
description: Builds data tables people can compare, sort, select and use on a phone - column choice and alignment, numbers, sticky headers, sorting, row actions, bulk selection, pagination, long lists and TanStack Table 9. Use when building or fixing a table, data grid, order list or admin list, or when a table is slow, too wide or hard to read.
license: MIT
compatibility: Any agent that reads Agent Skills. The audit command needs Node.js 20 or newer.
metadata:
  title: Data tables
  area: design
  lane: A
  requires: web
  globs: "**/*.html **/*.jsx **/*.tsx **/*.vue **/*.svelte **/*.astro"
  rules: "design/numeric-align perf/virtualize-long-lists a11y/table-headers"
  version: 1.1.0
---

# Data tables

Read `.frontend-skills/profile.json` and `.frontend-skills/lessons.md` first when they exist; a confirmed lesson wins over this skill.

## Rules

- Rows and columns that people compare are a `<table>` with `<th scope>` and a caption (a11y/table-headers); a list of things is a list.
- The first column names the row and links to it; the most needed columns follow.
- Numbers align to the end with tabular figures; text to the start; never center (design/numeric-align).
- Sort with a button in the header and `aria-sort` on one `<th>`.
- Actions of a row are visible or in one menu named after the row.
- Selection has a header checkbox, a count, and says whether it covers the page or all results.
- Sort, filters and page live in the address.
- A wide table scrolls inside a named, focusable region; nothing is hidden silently.
- Page long lists; render only visible rows when one scroll is a must (perf/virtualize-long-lists).

## Do this

1. Ask what question the table answers. Order and drop columns by it; the rest goes to the detail page or a column menu.
2. Build the plain table on the server with the first page of data; it should be useful without a script.
3. Set widths by content: names flexible, codes and dates fixed, one column takes the rest.
4. Add sorting, then selection and bulk actions, then column settings, each only when somebody needs it.
5. Choose the small-screen form: scroll with a fixed first column for comparing, cards for looking up one item.
6. Design empty, loading, error and "no permission for these rows" (`fe-ui-states`).

## Check

- `npx github:dawidolko/frontend-skills audit --changed` checks headers and structure; `audit --url URL` finds scroll regions without focus.
- By hand: 1 row, 1,000 rows, a very long name, a phone, keyboard only, a screen reader moving by cell.

## References

- [references/tables.md](references/tables.md): markup, density, sticky parts, small screens, selection, long lists and a TanStack Table 9 example with the changed API. Read it when you build a table with more than a few static rows.
- [references/example.md](references/example.md): invoices that can be compared, bad and good side by side with the reasons, and a checklist to run. Read it before the first change of this kind.
