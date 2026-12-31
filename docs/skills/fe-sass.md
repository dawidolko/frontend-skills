<!-- Written by tools/docs.mjs from skills/styling/fe-sass/SKILL.md. Change the skill, not this page. -->

# Sass (SCSS) (`fe-sass`)

Writes and reviews Sass (SCSS) for Dart Sass - the module system with @use and @forward, sass:math and sass:color, division, placeholders, the project's px-to-rem helper - and says when plain CSS now does the job. Use when editing .scss files or scss style blocks, removing @import or deprecation warnings, or asked to review Sass.

| | |
| --- | --- |
| Area | Styling |
| Installed when the project has | `sass` |
| Loaded for files like | `**/*.scss` `**/*.sass` `**/*.vue` `**/*.svelte` `**/*.astro` |
| Size (estimated tokens) | 75 always, 1060 when used, 349 and 1926 for the reference |
| Source | [SKILL.md](../../skills/styling/fe-sass/SKILL.md), [example.md](../../skills/styling/fe-sass/references/example.md), [sass.md](../../skills/styling/fe-sass/references/sass.md) |

## What it tells the agent

- Load files with `@use` and re-export with `@forward`; never `@import` (sass/no-import).
- Call built-ins through their modules: `map.get`, `math.percentage`, `string.index` (sass/no-global-builtins).
- Change colours with `color.scale` or `color.adjust`, never `darken`, `lighten` or `fade-out` (sass/no-legacy-color-functions).
- Divide with `math.div()`; a bare `/` between Sass values is deprecated (sass/math-div).
- Write sizes with the project's px-to-rem function, never raw px (css/rem-helper) or a hand-made `math.div(24px, 16px) * 1rem` (sass/rem-helper).
- `@extend` only `%placeholders`; otherwise use a mixin (sass/no-extend-class).
- Compile with Dart Sass (`sass` or `sass-embedded`), never `node-sass` (sass/no-node-sass).
- Themeable values are CSS custom properties; Sass variables are build-time constants (sass/custom-properties-for-themes).
- Keep nesting shallow (about three levels) and put declarations before nested rules.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`sass/no-import`](../../rules/sass/no-import/rule.md) | moderate | audit | Load Sass files with @use and @forward, not @import, which is deprecated and will be removed in Dart Sass 3. |
| [`sass/no-global-builtins`](../../rules/sass/no-global-builtins/rule.md) | minor | audit | Call Sass built-in functions through their module (map.get, math.div, string.index) after @use "sass:...", not as globals. |
| [`sass/no-legacy-color-functions`](../../rules/sass/no-legacy-color-functions/rule.md) | minor | audit | Adjust colours with color.scale or color.adjust (and read channels with color.channel), not darken, lighten, fade-out and the like. |
| [`sass/math-div`](../../rules/sass/math-div/rule.md) | minor | audit | Divide with math.div() in Sass; a slash between Sass values is becoming a list separator, as it is in CSS. |
| [`sass/rem-helper`](../../rules/sass/rem-helper/rule.md) | minor | audit | Sizes are converted with the project's {{rem-function.name\|px-to-rem function}}, never by dividing by a hard-coded base by hand. |
| [`css/rem-helper`](../../rules/css/rem-helper/rule.md) | minor | audit | Font sizes and spacing use the project's px-to-rem helper ({{rem-function.name\|its rem function}}), not raw px. |
| [`sass/no-extend-class`](../../rules/sass/no-extend-class/rule.md) | minor | audit | Extend only placeholder selectors (%name), or use a mixin; @extend of a real class copies selectors everywhere it appears. |
| [`sass/no-node-sass`](../../rules/sass/no-node-sass/rule.md) | moderate | audit | Compile Sass with Dart Sass (the sass or sass-embedded package), never node-sass, which is deprecated LibSass. |
| [`sass/custom-properties-for-themes`](../../rules/sass/custom-properties-for-themes/rule.md) | minor | a person | Values that change at run time (themes, dark mode, user settings) are CSS custom properties; Sass variables are for build-time constants. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-sass
```

It works together with [`fe-css-architecture`](fe-css-architecture.md).

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-sass/)
