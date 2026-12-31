<!-- Written by tools/docs.mjs from skills/styling/fe-css-modern/SKILL.md. Change the skill, not this page. -->

# Modern CSS features (`fe-css-modern`)

Uses current CSS features where they replace JavaScript or preprocessor work - native nesting, :has(), @scope, color-mix() and oklch, light-dark(), @starting-style, @property, text-wrap, anchor positioning - each with its Baseline status and a fallback. Use when modernising a stylesheet, replacing a JS-driven style, or asked "can I use this CSS feature", "do we still need Sass for this".

| | |
| --- | --- |
| Area | Styling |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.css` `**/*.scss` `**/*.less` `**/*.vue` `**/*.svelte` `**/*.astro` |
| Size (estimated tokens) | 94 always, 938 when used, 373 and 1953 for the reference |
| Source | [SKILL.md](../../skills/styling/fe-css-modern/SKILL.md), [example.md](../../skills/styling/fe-css-modern/references/example.md), [modern-css.md](../../skills/styling/fe-css-modern/references/modern-css.md) |

## What it tells the agent

- Check a feature's Baseline status against the project's browser targets before relying on it (css/baseline-check).
- Native nesting never joins `&` to a suffix (`&__title`); write the full selector or `&.modifier` (css/nesting-no-concat).
- With `light-dark()`, declare `color-scheme: light dark` on `:root` (css/light-dark-color-scheme).
- Anchor positioning and scroll-driven animations go in `@supports` with a working fallback (css/limited-needs-supports).
- Use `:has()` for parent and sibling state (`.field:has(:user-invalid)`), with no `:has()` or pseudo-element inside it (css/has-argument).
- Build palettes in `oklch()` and derive states with `color-mix(in oklch, …)`; still check contrast of every text pair.
- Animate entry and `display` changes with `@starting-style` and `transition-behavior: allow-discrete`, not timeouts.
- Register a custom property that must animate with `@property` and all three descriptors: `syntax`, `inherits`, `initial-value` (css/property-descriptors).
- `text-wrap: balance` for headings, `pretty` for body text: both fail safe.
- Use `@scope` only as enhancement until it is Widely available; keep the class naming that works without it.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`css/baseline-check`](../../rules/css/baseline-check/rule.md) | minor | a person | Before using a newer CSS feature, check its Baseline status against the project's browser targets and plan the fallback. |
| [`css/nesting-no-concat`](../../rules/css/nesting-no-concat/rule.md) | serious | audit | In native CSS nesting, never build class names from "&" plus a suffix (&__title); write the full selector. |
| [`css/light-dark-color-scheme`](../../rules/css/light-dark-color-scheme/rule.md) | moderate | audit | A project that uses light-dark() declares color-scheme (light dark) on :root or in a meta tag, or the dark values never apply. |
| [`css/limited-needs-supports`](../../rules/css/limited-needs-supports/rule.md) | moderate | audit | CSS that only just became Baseline (anchor positioning, scroll-driven animations) sits in @supports with a working fallback. |
| [`css/has-argument`](../../rules/css/has-argument/rule.md) | moderate | audit | Never put another :has() or a pseudo-element inside :has(); the browser drops the whole rule. |
| [`css/property-descriptors`](../../rules/css/property-descriptors/rule.md) | moderate | audit | An @property rule has syntax, inherits and (unless the syntax is "*") initial-value; without them it is ignored as a whole. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-css-modern
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-css-modern/)
