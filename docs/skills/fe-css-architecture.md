<!-- Written by tools/docs.mjs from skills/styling/fe-css-architecture/SKILL.md. Change the skill, not this page. -->

# CSS architecture and tokens (`fe-css-architecture`)

Organises and reviews stylesheets (CSS, SCSS, Less, component styles) around the project's own tokens, helpers and icon set - cascade layers, specificity, rem sizing, unitless line-height, z-index scale, no magic numbers or hard-coded asset paths. Use when writing or refactoring CSS, adding a component's styles, or asked "clean up this CSS", "why does this style not apply", "use our tokens".

| | |
| --- | --- |
| Area | Styling |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.css` `**/*.scss` `**/*.less` `**/*.vue` `**/*.svelte` `**/*.astro` |
| Size (estimated tokens) | 92 always, 1101 when used, 2297 and 496 for the reference |
| Source | [SKILL.md](../../skills/styling/fe-css-architecture/SKILL.md), [architecture.md](../../skills/styling/fe-css-architecture/references/architecture.md), [example.md](../../skills/styling/fe-css-architecture/references/example.md) |

## What it tells the agent

- Take colours and spacing from the project's tokens; a literal used three times becomes a custom property (css/design-tokens).
- No hand-tuned offsets (`top: -7px`): use a step of the spacing scale or derive it from layout (css/no-magic-numbers).
- `z-index` comes from a named scale; inside a component use `isolation: isolate` and small values (css/z-index-scale).
- Sizes go through the project's px-to-rem function when it has one, `rem-calc(16px)` (css/rem-helper); otherwise font sizes are `rem` (css/rem-units).
- `line-height` is unitless, such as `1.5` (css/unitless-line-height).
- Order the cascade once with `@layer reset, base, components, utilities;`; `!important` only in utilities (css/no-important).
- Style classes, not ids; keep selectors to one or two classes and wrap resets in `:where()` (css/no-id-selectors).
- Icons come from the generated set (class, mixin or sprite), never a `url()` to an icon file (css/icon-from-set).
- Images and fonts by a relative path or alias the bundler resolves, never `/images/…` (css/asset-url).
- No hand-written vendor prefixes; Autoprefixer adds what the browserslist needs (css/no-stale-prefixes).
- Follow the naming convention the project already uses (BEM, CSS Modules, utilities); never mix two in one component.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`css/design-tokens`](../../rules/css/design-tokens/rule.md) | minor | audit | Colours and spacing come from the project's tokens (custom properties or variables); a literal that has a token, or repeats, is a finding. |
| [`css/no-magic-numbers`](../../rules/css/no-magic-numbers/rule.md) | minor | audit | Offsets and spacing use the project's spacing scale or come from layout; hand-tuned one-off values such as top -7px are a finding. |
| [`css/z-index-scale`](../../rules/css/z-index-scale/rule.md) | minor | audit | z-index values come from a named scale (custom properties or Sass variables), not ad hoc numbers such as 999 or 9999. |
| [`css/rem-helper`](../../rules/css/rem-helper/rule.md) | minor | audit | Font sizes and spacing use the project's px-to-rem helper ({{rem-function.name\|its rem function}}), not raw px. |
| [`css/rem-units`](../../rules/css/rem-units/rule.md) | minor | audit | Font sizes are written in rem (or em), never px, in projects without a rem helper; with one, css/rem-helper applies. |
| [`css/unitless-line-height`](../../rules/css/unitless-line-height/rule.md) | minor | audit | line-height is a unitless number (for example 1.5), never px, em or a percentage, so it scales with each element's font size. |
| [`css/no-important`](../../rules/css/no-important/rule.md) | minor | audit | !important appears only in utility classes, user-preference overrides and third-party overrides, never to win a specificity fight. |
| [`css/no-id-selectors`](../../rules/css/no-id-selectors/rule.md) | minor | audit | Style elements by class, not by id; an id selector outweighs any number of classes and makes the rule hard to override. |
| [`css/icon-from-set`](../../rules/css/icon-from-set/rule.md) | minor | audit | With a generated icon set, CSS uses its icon classes or mixin, never a url() hard-coded to an icon file. |
| [`css/asset-url`](../../rules/css/asset-url/rule.md) | minor | audit | In a bundled project, url() to images and fonts is a relative path or alias the bundler resolves, not a hard-coded root or public/ path. |
| [`css/no-stale-prefixes`](../../rules/css/no-stale-prefixes/rule.md) | minor | audit | No hand-written vendor prefixes for features browsers support unprefixed (border-radius, transitions, transforms, flexbox, gradients). |
| [`css/import-first`](../../rules/css/import-first/rule.md) | serious | audit | "@import stands at the top of a stylesheet, before every other rule." |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-css-architecture
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-css-architecture/)
