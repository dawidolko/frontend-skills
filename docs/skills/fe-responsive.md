<!-- Written by tools/docs.mjs from skills/foundations/fe-responsive/SKILL.md. Change the skill, not this page. -->

# Responsive design (`fe-responsive`)

Makes pages and components work from 320 CSS px phones to wide screens and at 400% zoom - viewport meta, fluid type and space, content breakpoints and container queries, no fixed wide boxes, dvh units, touch targets, no hover-only content, orientation and print. Use when building or fixing a layout for mobile, or asked "make this responsive", "it breaks on mobile", "it scrolls sideways".

| | |
| --- | --- |
| Area | Foundations |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.html` `**/*.css` `**/*.scss` `**/*.less` `**/*.jsx` `**/*.tsx` and more |
| Size (estimated tokens) | 93 always, 1125 when used, 456 and 1971 for the reference |
| Source | [SKILL.md](../../skills/foundations/fe-responsive/SKILL.md), [example.md](../../skills/foundations/fe-responsive/references/example.md), [responsive.md](../../skills/foundations/fe-responsive/references/responsive.md) |

## What it tells the agent

- Every document has `<meta name="viewport" content="width=device-width, initial-scale=1">` (responsive/viewport-meta).
- Never block zoom: no `user-scalable=no`, no `maximum-scale` below 2 (a11y/zoom-not-blocked).
- Write the narrow layout first and widen it with `min-width` queries placed where the content breaks, in `em`, not device widths.
- Components react to their slot with `@container`; media queries are for page regions.
- No box wider than 320 CSS px without a cap: `max-width` or `min(100%, …)` (responsive/no-fixed-wide-width).
- Fluid type mixes `rem` into the formula, `clamp(1rem, 0.9rem + 1vw, 1.5rem)`, never viewport units alone (responsive/no-viewport-font-size).
- Font sizes in `rem` (the project's helper when it has one) (css/rem-units).
- Full-height sections use `min-height: 100svh` or `100dvh`, not `100vh` (responsive/dynamic-viewport-units).
- Pointer targets are at least 24×24 CSS px, primary touch controls about 44×44.
- Nothing is revealed on hover alone: show it on `:focus-within` and make it reachable on touch (responsive/no-hover-only).
- The page reads at 320 CSS px and 400% zoom without sideways scrolling, in both orientations (responsive/reflow, responsive/orientation).

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`responsive/viewport-meta`](../../rules/responsive/viewport-meta/rule.md) | serious | audit | Every HTML document has &lt;meta name="viewport" content="width=device-width, initial-scale=1">. |
| [`a11y/zoom-not-blocked`](../../rules/a11y/zoom-not-blocked/rule.md) | critical | audit | The viewport never disables zoom (no user-scalable=no, no maximum-scale below 2). |
| [`responsive/dynamic-viewport-units`](../../rules/responsive/dynamic-viewport-units/rule.md) | minor | audit | A full-height layout uses 100dvh (or svh) instead of 100vh, which is taller than the visible area on mobile. |
| [`responsive/no-viewport-font-size`](../../rules/responsive/no-viewport-font-size/rule.md) | serious | audit | Text is never sized with viewport units alone (font-size 5vw); fluid type mixes in rem, as in clamp(1rem, 0.9rem + 1vw, 1.5rem). |
| [`responsive/no-fixed-wide-width`](../../rules/responsive/no-fixed-wide-width/rule.md) | serious | audit | No layout box gets a fixed width wider than 320 CSS px; cap it with max-width or min(100%, …) so the page reflows on narrow screens. |
| [`responsive/no-hover-only`](../../rules/responsive/no-hover-only/rule.md) | serious | audit | Nothing is revealed on hover alone; content and controls shown on hover also show on keyboard focus and are reachable on touch. |
| [`responsive/reflow`](../../rules/responsive/reflow/rule.md) | serious | a person | The page reads without sideways scrolling at 320 CSS px and 400% zoom; only tables, maps and similar may scroll both ways. |
| [`responsive/orientation`](../../rules/responsive/orientation/rule.md) | serious | a person | The page works in portrait and landscape; it never locks the orientation or asks people to rotate unless one orientation is essential. |
| [`css/rem-units`](../../rules/css/rem-units/rule.md) | minor | audit | Font sizes are written in rem (or em), never px, in projects without a rem helper; with one, css/rem-helper applies. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-responsive
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-responsive/)
