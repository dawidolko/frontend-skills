# Typography reference

Depth for `fe-typography`. Baseline data: web-features 3.51.0, read 2026-12-30.

## A scale to start from [design/type-scale]

```css
:root {
  --text-xs: 0.75rem;    /* 12: badges, table notes */
  --text-sm: 0.875rem;   /* 14: secondary text, dense tables */
  --text-base: 1rem;     /* 16: body */
  --text-lg: 1.25rem;    /* 20: lead text, card titles */
  --text-xl: 1.5rem;     /* 24: section titles */
  --text-2xl: clamp(1.75rem, 1.45rem + 1.2vw, 2.25rem);
  --text-3xl: clamp(2.25rem, 1.6rem + 2.6vw, 3.5rem);
}
```

| Product | Ratio | Body | Reason |
| --- | --- | --- | --- |
| Dense tool, tables | 1.15 to 1.2 | 14 to 16px | many levels on one screen |
| Shop, documentation | 1.25 | 16px | clear steps, still compact |
| Article, landing page | 1.33 and more at the top | 17 to 20px | few levels, long reading |

A size in `vw` alone does not grow when the person zooms. Keep a `rem` part in each `clamp()`.

## Line height and measure [design/line-height, design/measure]

| Text | Line height | Width |
| --- | --- | --- |
| Display, above 40px | 1.05 to 1.15 | up to 20ch, balanced |
| Headings | 1.2 to 1.3 | up to 35ch |
| Body | 1.5 to 1.65 | 45 to 80 characters |
| Interface labels, one line | 1.2 to 1.4 | as needed |

`ch` is the width of the zero, so `65ch` holds more than 65 letters in most typefaces: treat it as a start and count one line.

WCAG 1.4.12 lets people set line height 1.5, paragraph space 2, letter space 0.12 and word space 0.16 times the font size. Boxes with a fixed height clip that text; use `min-block-size`.

## Headings

```css
h1, h2, h3 { text-wrap: balance; line-height: 1.15; letter-spacing: -0.01em; }
p { text-wrap: pretty; }
```

- `text-wrap: balance` is Baseline Widely available since November 2026. `pretty` is not Baseline; it is a harmless extra.
- Negative letter spacing is for large sizes only. Small capitals text gets a little positive spacing (0.04em to 0.08em).
- The look and the level are separate: an `<h2>` may be small, an `<h3>` never replaces it for its size.

## Choosing typefaces

1. Collect needs: languages, weights, italics, tabular figures, screen sizes, licence.
2. Compare the difficult signs side by side: `Il1`, `O0`, `rn m`, `ąęłż`, `€ 1.284,50`.
3. Pair by contrast of construction (a serif for reading, a sans serif for the interface), not two similar sans serifs.
4. The system font is a good choice when speed or a native feel matters. Make it a decision:

```css
font-family: system-ui, sans-serif;
```

5. Match the fallback to the web font so that text does not jump (see `fe-fonts`).

Avoid a typeface only because every template of the year uses it: people have learned to connect it with templates [design/own-direction].

## Figures and features

| Need | CSS |
| --- | --- |
| Columns of numbers, timers, prices | `font-variant-numeric: tabular-nums` |
| Zero that is not an O, in codes | `font-variant-numeric: slashed-zero` |
| Fractions in recipes | `font-variant-numeric: diagonal-fractions` |
| Weight or width in small steps | a variable font and `font-weight: 450` |
| No faked styles | `font-synthesis: none`, after loading the real files |

## Languages

- Set `lang`; hyphenation, quotes and font choice depend on it.
- German and Finnish need `hyphens: auto` and `overflow-wrap: break-word` in narrow columns.
- Arabic, Hindi and Thai need more line height and have no capitals; never space their letters.
- Chinese and Japanese read well at 35 to 40 characters per line and have no true italics.
- Quotes and dashes differ: „Polish”, “English”, « français ». Write the characters, not `"`.

## Faults and repairs

| You see | Cause | Repair |
| --- | --- | --- |
| Everything looks equally important | sizes 14, 15, 16, 18 | delete two sizes, use weight |
| A paragraph is tiring | line of 120 characters | `max-inline-size: 65ch` |
| One word alone in the last line of a title | no balancing | `text-wrap: balance` |
| Numbers dance when they update | proportional figures | `tabular-nums` |
| Letters look smeared | faked bold | load the weight |
| Text shrinks on phones | size in `vw` | `clamp()` with `rem` |

## Sources

- U.S. Web Design System, Typography: https://designsystem.digital.gov/components/typography/
- GOV.UK Design System, Type scale: https://design-system.service.gov.uk/styles/type-scale/
- WCAG 2.2, Understanding SC 1.4.12 Text Spacing: https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html
- MDN, text-wrap: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-wrap
- MDN, font-variant-numeric: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-numeric
- W3C, Internationalization, typography index: https://www.w3.org/International/articlelist
