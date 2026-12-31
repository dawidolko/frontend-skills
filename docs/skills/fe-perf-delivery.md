<!-- Written by tools/docs.mjs from skills/performance/fe-perf-delivery/SKILL.md. Change the skill, not this page. -->

# JavaScript, CSS and asset delivery (`fe-perf-delivery`)

Ships less and earlier - JavaScript and CSS delivery, code splitting, hydration cost, third-party scripts and facades, resource hints, caching headers and modern browser targets - in any stack. Use when a bundle is large, a page loads many scripts, adding analytics, a widget or a dependency, setting cache headers, or when asked "why is this page heavy" or "reduce JavaScript".

| | |
| --- | --- |
| Area | Performance |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.html` `**/*.jsx` `**/*.tsx` `**/*.js` `**/*.vue` `**/*.svelte` and more |
| Size (estimated tokens) | 81 always, 889 when used, 1443 and 548 for the reference |
| Source | [SKILL.md](../../skills/performance/fe-perf-delivery/SKILL.md), [delivery.md](../../skills/performance/fe-perf-delivery/references/delivery.md), [example.md](../../skills/performance/fe-perf-delivery/references/example.md) |

## What it tells the agent

- Head scripts use `defer` or `type="module"`; third-party scripts use `async`, `defer` or a framework strategy (perf/render-blocking-script, perf/third-party-async).
- Shipped CSS never chains files with `@import`; link them or bundle them (perf/css-no-import).
- Never import all of `lodash` or `moment` in client code; use `lodash-es`, per-method paths or `Intl` (perf/no-whole-library-import).
- Split by route and load rare features with `import()` (perf/code-split).
- Each third party has an owner and a reason, loads late, and heavy embeds start as a facade (perf/third-party-cost).
- Hashed assets are cached a year as `immutable`; HTML is `no-cache` (perf/cache-static-assets).
- Declare browser targets once; no blanket polyfills for Baseline features (perf/no-legacy-javascript).
- Hydrate only what is interactive: server-render static parts, use islands or server components.
- Preconnect to at most two or three critical origins; preload only late-discovered critical files.
- Before adding a dependency, check its size and whether the platform already does it.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`perf/render-blocking-script`](../../rules/perf/render-blocking-script/rule.md) | moderate | audit | A script in the head loads with defer, async or type="module", never as a plain blocking script. |
| [`perf/third-party-async`](../../rules/perf/third-party-async/rule.md) | moderate | audit | Third-party scripts load with async or defer (or a framework strategy such as lazyOnload), never as parser-blocking tags. |
| [`perf/css-no-import`](../../rules/perf/css-no-import/rule.md) | moderate | audit | Shipped CSS does not chain stylesheets with @import; link them in the HTML or combine them in a build. |
| [`perf/no-whole-library-import`](../../rules/perf/no-whole-library-import/rule.md) | moderate | audit | Client code does not import all of lodash or moment; use lodash-es, per-method imports, Intl or the platform. |
| [`perf/code-split`](../../rules/perf/code-split/rule.md) | moderate | audit --url | JavaScript is split by route, and features that most visits do not use load on demand with dynamic import(). |
| [`perf/third-party-cost`](../../rules/perf/third-party-cost/rule.md) | moderate | audit --url | Each third-party script earns its place, loads late, and heavy embeds (video, maps, chat) start as a lightweight facade. |
| [`perf/cache-static-assets`](../../rules/perf/cache-static-assets/rule.md) | moderate | audit --url | Content-hashed assets are cached for a year as immutable; HTML is revalidated (no-cache), never cached long. |
| [`perf/no-legacy-javascript`](../../rules/perf/no-legacy-javascript/rule.md) | minor | audit --url | Do not ship polyfills and down-level transforms for features your target browsers already support; declare targets once. |
| [`perf/preload-as`](../../rules/perf/preload-as/rule.md) | moderate | audit | A preload link names what it loads with a valid as value. |
| [`perf/iframe-lazy`](../../rules/perf/iframe-lazy/rule.md) | minor | audit | Embedded videos and maps load lazily. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-perf-delivery
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-perf-delivery/)
