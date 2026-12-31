<!-- Written by tools/docs.mjs from skills/styling/fe-css-layout/SKILL.md. Change the skill, not this page. -->

# CSS layout (`fe-css-layout`)

Builds and reviews page and component layout in CSS with grid, flexbox, gap, container queries and logical properties, with no float columns, no fixed heights on text and no magic offsets. Use when laying out a page, a grid of cards, a sidebar, a toolbar or a form, or when asked "fix this layout", "this overflows", "center this", "make these line up".

| | |
| --- | --- |
| Area | Styling |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.css` `**/*.scss` `**/*.less` `**/*.vue` `**/*.svelte` `**/*.astro` |
| Size (estimated tokens) | 82 always, 961 when used, 386 and 1666 for the reference |
| Source | [SKILL.md](../../skills/styling/fe-css-layout/SKILL.md), [example.md](../../skills/styling/fe-css-layout/references/example.md), [layout.md](../../skills/styling/fe-css-layout/references/layout.md) |

## What it tells the agent

- Lay out with grid (two dimensions, card grids, page regions) or flexbox (one row or column); never float columns or clearfixes (css/no-float-layout).
- Space items with `gap` on the container, not margins on children with `:last-child` resets (css/gap-over-margins).
- Let content set heights: `min-height`, never a fixed `height` with `overflow: hidden` on text (css/no-fixed-height-text).
- Prefer intrinsic grids, `repeat(auto-fit, minmax(min(18rem, 100%), 1fr))`, over breakpoint steps.
- Components that live in slots of different widths respond with `@container`; the parent is the container, with `container-type: inline-size` and the name the query uses (css/container-type-size, css/container-query-container).
- Align with `align-items`, `justify-content` and `place-items`, not with nudged offsets or negative margins (css/no-magic-numbers).
- Line up nested parts across siblings (card titles, footers) with `subgrid`, not fixed heights.
- Use logical properties (`margin-inline`, `padding-block`, `inset-inline-start`) in new code, always in sites with right-to-left text (css/logical-properties).
- Never let a box be wider than its parent: `max-width: 100%`, `min-width: 0` on flex and grid children that hold long content.
- Keep source order equal to visual order; do not reorder with `order` or grid placement in a way that breaks reading and Tab order.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`css/no-float-layout`](../../rules/css/no-float-layout/rule.md) | minor | audit | Page and component layout uses grid or flexbox; float is only for wrapping text around media, and clearfix hacks are gone. |
| [`css/no-fixed-height-text`](../../rules/css/no-fixed-height-text/rule.md) | serious | audit | Boxes that hold text do not combine a fixed height with hidden overflow; use min-height so enlarged or spaced text is not clipped. |
| [`css/container-type-size`](../../rules/css/container-type-size/rule.md) | moderate | audit | Query containers use container-type inline-size; size is only for elements that get their height from elsewhere. |
| [`css/container-query-container`](../../rules/css/container-query-container/rule.md) | serious | audit | Every @container size query has an ancestor with container-type to measure, and the container name it asks for is declared. |
| [`css/gap-over-margins`](../../rules/css/gap-over-margins/rule.md) | minor | a person | Space the children of a flex or grid container with gap, not with margins on the children and last-child exceptions. |
| [`css/logical-properties`](../../rules/css/logical-properties/rule.md) | minor | a person | Sites that run or may run right to left use logical properties (margin-inline-start, inset-inline-end), not left and right. |
| [`css/no-magic-numbers`](../../rules/css/no-magic-numbers/rule.md) | minor | audit | Offsets and spacing use the project's spacing scale or come from layout; hand-tuned one-off values such as top -7px are a finding. |
| [`css/grid-areas-shape`](../../rules/css/grid-areas-shape/rule.md) | serious | audit | grid-template-areas has the same number of cells in each row, and each name fills one rectangle. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-css-layout
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-css-layout/)
