# Design token reference

Depth for `fe-design-tokens`. The DTCG Format Module 2025.10 is a report of a W3C Community Group, not a W3C Recommendation. Versions checked 2026-12-30: Style Dictionary 5.8, Tailwind CSS 4.3.

## Tiers [css/token-tiers]

| Tier | Example | Who reads it | Changes with |
| --- | --- | --- | --- |
| Palette | `--blue-600`, `--space-4` | roles only | a rebrand |
| Role | `--action-bg`, `--text-quiet`, `--gap-stack` | components | a theme |
| Component | `--card-padding` | one component | a variant |

Start with two tiers. A component tier for everything makes a long list and answers no question.

## Names

`<kind>-<role>-<part>-<state>`: `color-action-bg-hover`, `color-text-quiet`, `space-section`, `radius-control`, `shadow-raised`, `duration-fast`, `layer-toast`.

- Pairs belong together: `--action-bg` and `--on-action`.
- No hue in a role (`--text-blue` fails with the first theme), no size in a role (`--gap-16`).
- Steps: numbers with room between them (`space-4` is four times the unit).

## DTCG format

File name `*.tokens.json` or `*.tokens`, media type `application/design-tokens+json`.

```json
{
  "blue": {
    "$type": "color",
    "600": { "$value": { "colorSpace": "srgb", "components": [0, 0.4, 0.8], "hex": "#0066cc" } }
  },
  "action": {
    "$type": "color",
    "bg": { "$value": "{blue.600}", "$description": "Background of the main button" }
  },
  "space": {
    "$type": "dimension",
    "4": { "$value": { "value": 1, "unit": "rem" } }
  },
  "duration": {
    "fast": { "$type": "duration", "$value": { "value": 150, "unit": "ms" } }
  },
  "brand": { "$type": "color", "$value": "{blue.600}", "$deprecated": "Use action.bg" }
}
```

| Part of the format | Meaning |
| --- | --- |
| Properties start with `$` | names of tokens and groups must not |
| `$type` on a group | is inherited by its tokens |
| `{group.token}` | alias to a whole value |
| `$ref` with a JSON pointer | alias to a part of a value |
| `dimension` | `px` or `rem` only |
| `duration` | `ms` or `s` |
| Composite types | `border`, `shadow`, `typography`, `transition`, `gradient`, `strokeStyle` |
| `$extensions` | data of a tool, under its own name; keep what you do not know |

## Themes

Same names, other values. In CSS one block per theme; in files one file per theme that holds only the roles. The Resolver Module of the same group describes how sets and modifiers (theme, brand, density) combine; check what your tool supports before you depend on it.

```css
:root { color-scheme: light dark; --surface: light-dark(#ffffff, #1a1e23); }
[data-brand="north"] { --action-bg: var(--teal-600); }
[data-density="compact"] { --gap-stack: var(--space-2); }
```

A role that reads another custom property is computed where it is declared. Declare roles on the element that carries the theme attribute, not only on `:root`, or nested themes keep the outer values.

## Build

```js
import StyleDictionary from 'style-dictionary'

const css = { destination: 'tokens.css', format: 'css/variables', options: { outputReferences: true } }
const sd = new StyleDictionary({
  source: ['tokens/**/*.tokens.json'],
  platforms: { css: { transformGroup: 'css', buildPath: 'src/styles/', files: [css] } }
})
await sd.buildAllPlatforms()
```

`outputReferences` keeps `var(--blue-600)` in the roles, so a theme can still change one tier in the browser. Look at the first output for colours and dimensions written as objects; support for the 2025.10 value shapes depends on the version of the tool.

## Tailwind 4

```css
@import "tailwindcss";
@theme inline {
  --color-action: var(--action-bg);
  --color-quiet: var(--text-quiet);
}
```

`@theme` creates the utilities (`bg-action`), and `inline` makes them read your variables, so themes work. Turn off the default colours with `--color-*: initial`.

## Properties with a type

```css
@property --progress { syntax: "<percentage>"; inherits: false; initial-value: 0%; }
```

A registered property can be animated, and an invalid value falls back to its initial or inherited value. `@property` is Baseline Newly available since July 2024.

## Moving an old project

1. List all literals with their counts (`frontend-skills review --json`).
2. Name the most frequent colours and the spacing steps; replace these first.
3. Merge values that differ by a hair; ask a designer only about the rest.
4. Run `audit --changed` in the pull request, so nothing new slips in.

## Sources

- Design Tokens Community Group, Format Module 2025.10: https://www.designtokens.org/tr/2025.10/format/
- Design Tokens Community Group, Color Module 2025.10: https://www.designtokens.org/tr/2025.10/color/
- U.S. Web Design System, Design tokens: https://designsystem.digital.gov/design-tokens/
- Style Dictionary: https://styledictionary.com/
- Tailwind CSS, Theme variables: https://tailwindcss.com/docs/theme
- MDN, @property: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@property
