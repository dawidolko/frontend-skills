<!-- Written by tools/docs.mjs from skills/performance/fe-page-transitions/SKILL.md. Change the skill, not this page. -->

# Page transitions and prerendering (`fe-page-transitions`)

Makes moving between pages feel instant and continuous without a client router - speculation rules (prefetch and prerender), cross-document and same-document view transitions, the back/forward cache - and keeps it safe for logout links, analytics and reduced motion. Use when asked for page transitions, prerendering, "SPA feel" on a multi-page site, or when a view transition is skipped.

| | |
| --- | --- |
| Area | Performance |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.html` `**/*.jsx` `**/*.tsx` `**/*.js` `**/*.vue` `**/*.svelte` and more |
| Size (estimated tokens) | 83 always, 905 when used, 609 and 1067 for the reference |
| Source | [SKILL.md](../../skills/performance/fe-page-transitions/SKILL.md), [example.md](../../skills/performance/fe-page-transitions/references/example.md), [page-transitions.md](../../skills/performance/fe-page-transitions/references/page-transitions.md) |

## What it tells the agent

- Speculation rules are strict JSON; `prefetch` and `prerender` are lists, each rule has `urls` or `where` (perf/speculation-rules-valid).
- Rules exclude links that change something on a plain GET: sign out, add to cart, language or consent switches (perf/speculation-rules-unsafe-url).
- Prefetch broadly, prerender narrowly; start with `"eagerness": "moderate"`, never `immediate` for a whole site.
- Code that must run once per visit (analytics, ads, view counters) waits for `prerenderingchange` while `document.prerendering` is true.
- A `view-transition-name` belongs to one visible element at a time; in a list build it from the item's id (css/view-transition-name-unique).
- Between pages, opt in with `@view-transition { navigation: auto; }` in the CSS of both pages.
- Sliding and zooming transitions run only under `prefers-reduced-motion: no-preference` (css/reduced-motion).
- No `unload` listener and no `Cache-Control: no-store` without a reason: they switch off the back/forward cache (perf/bfcache-no-unload).
- After a same-document navigation move focus to the new heading (a11y/focus-route-change); a real page load does it for you.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`perf/speculation-rules-valid`](../../rules/perf/speculation-rules-valid/rule.md) | moderate | audit | A speculationrules script holds valid JSON, each rule names its URLs or a where condition, and eagerness is a real value. |
| [`perf/speculation-rules-unsafe-url`](../../rules/perf/speculation-rules-unsafe-url/rule.md) | serious | audit | Speculation rules leave out links that change something when they are fetched, such as sign out or add to cart. |
| [`css/view-transition-name-unique`](../../rules/css/view-transition-name-unique/rule.md) | moderate | audit | Items of a rendered list never share one fixed view-transition-name; two visible elements with the same name cancel the transition. |
| [`perf/bfcache-no-unload`](../../rules/perf/bfcache-no-unload/rule.md) | moderate | audit | No code listens to the unload event; use pagehide or visibilitychange so the page can use the back/forward cache. |
| [`css/reduced-motion`](../../rules/css/reduced-motion/rule.md) | moderate | audit | Non-essential motion (entrance animations, parallax, smooth scrolling) respects prefers-reduced-motion. |
| [`a11y/focus-route-change`](../../rules/a11y/focus-route-change/rule.md) | moderate | a person | After a client-side route change, focus moves to the new page's heading or main region and the new title is announced. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-page-transitions
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-page-transitions/)
