<!-- Written by tools/docs.mjs from skills/performance/fe-core-web-vitals/SKILL.md. Change the skill, not this page. -->

# Core Web Vitals (`fe-core-web-vitals`)

Improves Core Web Vitals in any stack - LCP 2.5 s, INP 200 ms and CLS 0.1 at the 75th percentile - with causes and fixes per framework (Next.js, Nuxt, Angular, Astro, SvelteKit, plain HTML), field measurement with web-vitals and the back/forward cache. Use when a page is slow to show, slow to respond or jumps, when PageSpeed or Search Console flags vitals, or when asked "why is LCP or INP bad".

| | |
| --- | --- |
| Area | Performance |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.html` `**/*.jsx` `**/*.tsx` `**/*.js` `**/*.vue` `**/*.svelte` and more |
| Size (estimated tokens) | 108 always, 1025 when used, 565 and 1518 for the reference |
| Source | [SKILL.md](../../skills/performance/fe-core-web-vitals/SKILL.md), [example.md](../../skills/performance/fe-core-web-vitals/references/example.md), [vitals.md](../../skills/performance/fe-core-web-vitals/references/vitals.md) |

## What it tells the agent

- Targets at the 75th percentile of real visits, mobile and desktop apart: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1.
- The LCP image is in the server HTML with `fetchpriority="high"`; a CSS background LCP image is preloaded (perf/lcp-image).
- Never `loading="lazy"` on the hero or a high-priority image (perf/lcp-image-not-lazy).
- Images and videos have `width` and `height`; embeds and ad slots reserve their space (perf/img-dimensions, perf/layout-shift).
- Head scripts use `defer` or `type="module"`; fonts use `font-display` with a matched fallback (perf/render-blocking-script, perf/font-display).
- Handlers paint first and yield; work over 50 ms is split or moved to a worker (perf/yield-long-tasks).
- Never listen to `unload`; use `pagehide` or `visibilitychange` (perf/bfcache-no-unload).
- Insert late content (banners, toasts, cookie bars) over the page, never above existing content.
- Use the framework's image, font and script components before hand-written tags.
- Judge vitals on field data; a lab run (Lighthouse) only explains the causes. Measure INP with `onINP`; `onFID` is gone (perf/inp-not-fid).

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`perf/lcp-image`](../../rules/perf/lcp-image/rule.md) | moderate | audit --url | The LCP image is in the initial HTML, not lazy, and has fetchpriority="high"; a CSS background LCP image is preloaded. |
| [`perf/lcp-image-not-lazy`](../../rules/perf/lcp-image-not-lazy/rule.md) | moderate | audit | The image most likely to be the Largest Contentful Paint (hero, high priority) is never loading="lazy". |
| [`perf/layout-shift`](../../rules/perf/layout-shift/rule.md) | moderate | audit --url | Nothing moves after it appears - space is reserved for images, embeds, ads and late content (CLS 0.1 or less). |
| [`perf/yield-long-tasks`](../../rules/perf/yield-long-tasks/rule.md) | moderate | a person | Main-thread work over 50 ms is split and yields, and event handlers do the visible update first (INP 200 ms or less). |
| [`perf/inp-not-fid`](../../rules/perf/inp-not-fid/rule.md) | moderate | audit | Responsiveness is measured with INP (onINP); First Input Delay is retired and web-vitals 5 no longer exports onFID. |
| [`perf/bfcache-no-unload`](../../rules/perf/bfcache-no-unload/rule.md) | moderate | audit | No code listens to the unload event; use pagehide or visibilitychange so the page can use the back/forward cache. |
| [`perf/img-dimensions`](../../rules/perf/img-dimensions/rule.md) | moderate | audit | Every img has width and height attributes (or a CSS aspect ratio) so the browser reserves its space. |
| [`perf/render-blocking-script`](../../rules/perf/render-blocking-script/rule.md) | moderate | audit | A script in the head loads with defer, async or type="module", never as a plain blocking script. |
| [`perf/font-display`](../../rules/perf/font-display/rule.md) | minor | audit | Every @font-face and Google Fonts URL sets font-display (swap or optional) so text is visible while the font loads. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-core-web-vitals
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-core-web-vitals/)
