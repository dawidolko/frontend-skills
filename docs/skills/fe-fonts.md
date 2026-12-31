<!-- Written by tools/docs.mjs from skills/performance/fe-fonts/SKILL.md. Change the skill, not this page. -->

# Web fonts (`fe-fonts`)

Loads web fonts fast and without layout shift - self-hosted WOFF2, font-display, a correct preload with crossorigin, subsetting and unicode-range, variable fonts, metric-matched fallbacks, system font stacks, and next/font or @nuxt/fonts. Use when adding or changing fonts, when text is invisible or jumps while loading, or when Lighthouse flags fonts.

| | |
| --- | --- |
| Area | Performance |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.css` `**/*.scss` `**/*.less` `**/*.html` `**/*.jsx` `**/*.tsx` and more |
| Size (estimated tokens) | 75 always, 920 when used, 525 and 1339 for the reference |
| Source | [SKILL.md](../../skills/performance/fe-fonts/SKILL.md), [example.md](../../skills/performance/fe-fonts/references/example.md), [fonts.md](../../skills/performance/fe-fonts/references/fonts.md) |

## What it tells the agent

- Every `@font-face` and font CDN URL sets `font-display` (`swap`, or `optional` for body text when layout shift matters) (perf/font-display).
- Serve WOFF2 only (perf/font-woff2).
- Self-host fonts from your own origin; with a font CDN, preconnect to its file origin with `crossorigin` (perf/font-preconnect).
- Preload at most the one or two fonts used in the first view, with `as="font" type="font/woff2" crossorigin` (perf/font-preload-crossorigin).
- Match the fallback font's metrics with `size-adjust` so the swap does not shift the layout (perf/font-fallback-metrics).
- Reference font files by a relative path or alias the bundler resolves (css/asset-url).
- Subset to the scripts you use and split them with `unicode-range`; check that the licence allows it.
- One variable font file instead of one file per weight when you use three or more weights.
- Use the framework's font tool when there is one (`next/font`, `@nuxt/fonts`); it self-hosts, preloads and adjusts fallbacks.
- Icons are SVG, not icon fonts; consider the system font stack when brand type is not essential.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`perf/font-display`](../../rules/perf/font-display/rule.md) | minor | audit | Every @font-face and Google Fonts URL sets font-display (swap or optional) so text is visible while the font loads. |
| [`perf/font-woff2`](../../rules/perf/font-woff2/rule.md) | moderate | audit | Web fonts are served as WOFF2; TTF, OTF, EOT and plain WOFF files are dead weight for current browsers. |
| [`perf/font-preload-crossorigin`](../../rules/perf/font-preload-crossorigin/rule.md) | moderate | audit | A font preload has crossorigin (and type font/woff2); without it the preload is wasted and the font is fetched twice. |
| [`perf/font-preconnect`](../../rules/perf/font-preconnect/rule.md) | minor | audit | Fonts are self-hosted, or the font CDN's file origin (fonts.gstatic.com) is preconnected with crossorigin. |
| [`perf/font-fallback-metrics`](../../rules/perf/font-fallback-metrics/rule.md) | minor | a person | The fallback font is adjusted to the web font's metrics (size-adjust and overrides) so the swap does not shift the layout. |
| [`css/asset-url`](../../rules/css/asset-url/rule.md) | minor | audit | In a bundled project, url() to images and fonts is a relative path or alias the bundler resolves, not a hard-coded root or public/ path. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-fonts
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-fonts/)
