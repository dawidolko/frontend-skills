# Colour reference

Depth for `fe-color-system`. Baseline data: web-features 3.51.0, read 2026-12-30.

## Palette in OKLCH

`oklch(L C H)`: lightness 0 to 1, chroma from 0 to about 0.37, hue in degrees. Two colours with the same L look equally light, which is not true for HSL.

```css
:root {
  --blue-50: oklch(0.97 0.015 255);
  --blue-200: oklch(0.88 0.06 255);
  --blue-500: oklch(0.62 0.17 255);
  --blue-600: oklch(0.54 0.18 255);
  --blue-700: oklch(0.47 0.16 255);
  --blue-900: oklch(0.32 0.09 255);
}
```

- Lower the chroma at both ends; full chroma at L 0.97 or 0.25 lies outside what screens show.
- Greys with a trace of the brand hue (chroma 0.005 to 0.015) sit better beside the accent than pure grey.
- Eight to ten steps per hue are enough. Name them with numbers, because names such as "light" run out.
- `oklch()` and `color-mix()` are Baseline Widely available. Relative colours (`oklch(from var(--x) …)`) have been Newly available since September 2024, `contrast-color()` since April 2026.

## Roles [design/colour-roles]

| Role | Light | Dark | Needs |
| --- | --- | --- | --- |
| `--page` | `#f6f7f9` | `#111417` | |
| `--surface` | `#ffffff` | `#1a1e23` | |
| `--surface-raised` | `#ffffff` with a shadow | `#23282e` | lighter than the surface in dark |
| `--text` | `#1a1d21` | `#e8eaed` | 7:1 on surfaces if you can |
| `--text-quiet` | `#59616b` | `#a7afb9` | 4.5:1 on page and surface |
| `--border` | `#d5d9de` | `#343b43` | decoration only |
| `--border-control` | `#7a838e` | `#7f8894` | 3:1, fields and checkboxes |
| `--action` | `#0b57d0` | `#8ab4f8` | 4.5:1 as text, 3:1 as a shape |
| `--on-action` | `#ffffff` | `#10233f` | 4.5:1 on `--action` |
| `--focus` | `#0b57d0` | `#a8c7fa` | 3:1 against what is next to it |
| `--danger` | `#b3261e` | `#f2b8b5` | 4.5:1 |
| `--success` | `#1b6e3c` | `#81c995` | 4.5:1 |

## Contrast [a11y/contrast-literal, a11y/non-text-contrast]

| What | Ratio | Criterion |
| --- | --- | --- |
| Text under 24px, or under 18.66px bold | 4.5:1 | 1.4.3 AA |
| Larger text | 3:1 | 1.4.3 AA |
| Edge of a field, icon that carries meaning, chart line, focus ring | 3:1 | 1.4.11 AA |
| Text at the enhanced level | 7:1 | 1.4.6 AAA |
| Disabled controls, pure decoration, logos | none | still keep them readable |

Ratios are not rounded: 4.48:1 (`#777` on white) fails. Placeholder text is text. White on a mid yellow, green or orange never passes; use dark text on these hues.

Text on a photograph: put a solid or strongly tinted panel under it, or darken the picture enough for its lightest part.

## Dark theme without a flash [css/color-scheme-dark]

```css
:root { color-scheme: light dark; }
:root[data-theme="light"] { color-scheme: light; }
:root[data-theme="dark"] { color-scheme: dark; }
:root {
  --surface: light-dark(#ffffff, #1a1e23);
  --text: light-dark(#1a1d21, #e8eaed);
}
```

`light-dark()` is Baseline Widely available since November 2026 and follows `color-scheme`, so one line per role serves both themes.

```html
<meta name="color-scheme" content="light dark">
<meta name="theme-color" media="(prefers-color-scheme: light)" content="#ffffff">
<meta name="theme-color" media="(prefers-color-scheme: dark)" content="#1a1e23">
<script>
  const saved = localStorage.getItem('theme')
  if (saved) document.documentElement.dataset.theme = saved
</script>
```

The small script stands in the head before the stylesheet, so the first paint is right. Offer three choices: system, light, dark.

In the dark theme lower the brightness of large pictures a little, use lighter and less saturated accents, and replace shadows with lighter surfaces. Pure black with pure white is hard to read for many people with astigmatism.

## Forced colours

Windows contrast themes replace your colours. Borders and text survive; backgrounds and shadows do not.

- Give buttons and cards a `1px solid transparent` border: it becomes visible there.
- Keep a transparent outline on focus [a11y/focus-forced-colors].
- Use system colours for drawn things: `@media (forced-colors: active) { .switch-thumb { background: ButtonText; } }`.

## Colour is not the only sign [a11y/no-color-only]

A link inside text is underlined. An error has a text and an icon. A chart line has a label. A required field says "required". Look at the page through `filter: grayscale(1)` on the root element.

## Sources

- WCAG 2.2, Understanding SC 1.4.3: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- WCAG 2.2, Understanding SC 1.4.11: https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
- W3C, CSS Color 4: https://www.w3.org/TR/css-color-4/
- web.dev, color-scheme: https://web.dev/articles/color-scheme
- MDN, light-dark(): https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/light-dark
- MDN, forced-colors: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/forced-colors
- U.S. Web Design System, Using color: https://designsystem.digital.gov/design-tokens/color/overview/
