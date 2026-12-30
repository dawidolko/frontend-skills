# The design library

The parts that [`design`](commands/design.md) builds from. They are data of this repository, written for it: no list, colour, pairing or text was taken from another project. Look into them with `search` and `explain`:

```sh
npx github:dawidolko/frontend-skills search palette warm shop
npx github:dawidolko/frontend-skills explain style/quiet-care
```

| Kind | Entries | Each one says |
| --- | ---: | --- |
| `palette` | 60 | seeds in OKLCH for light and dark, moods, products, why, what to avoid |
| `type` | 51 | families for headings, text and code, weights, letter spacing, scale, why, what to avoid |
| `style` | 24 | shapes, density, navigation, tables, when to use it and when not, what to do and not to do |
| `pattern` | 44 | the parts of a page or section in order, why, what to avoid, a question that checks it, the rules that apply |
| `chart` | 20 | the question it answers, when, the limit, the label, the usual wrong choice |
| `copy` | 32 | what a message has to say in a state, a good and a bad example, why |

## Colour systems

A system is stored as five light and three dark seeds. `design/palette.mjs` works out 32 roles for each theme from them: page, surfaces, text, borders, the action with its hover, a quiet block, a large block, a second colour, focus, three states and five chart colours. Then it measures 80 pairs with the same function that `contrast` uses, on the rounded sRGB values a browser paints. A test fails when one pair of one system in one theme is under its ratio: 4.5:1 for text, 3:1 for borders of controls, focus rings and marks.

Pages in a strong middle tone cannot reach 7:1 for all of their text. A brief for older or low-vision readers never gets them.

Purple gradients, glass and cream with terracotta are not in the library. The one violet system is offered only when the brief names the colour.

## Type

All families come from Google Fonts and are under the SIL Open Font License 1.1, so they can be hosted with the site. The licence was read from the metadata of the [google/fonts](https://github.com/google/fonts) repository. The label "Latin Extended" was not trusted: on 2026-12-30 the full font files were opened with fontTools and searched for ą ć ę ł ń ó ś ź ż and their capitals.

- **Fredoka** is labelled Latin Extended and lacks Polish signs. It is not in the library; Baloo 2 stands in its place.
- **Lato** lacks some letters of Czech, Hungarian, Romanian and Turkish.
- **Marcellus** lacks the Romanian letters with a comma below.

The files that `design` writes name a system font that is close in width and shape as the fallback, and the preview uses it until you ask for the web fonts.

## How a direction is chosen

1. Words of the brief are looked up in lists: kinds of product, moods, audiences and colours. A word counts against when `not`, `no`, `without`, `nie` or `bez` stands before it.
2. Styles, colour systems and pairings get points for moods and products in common and lose points for opposites. A palette also has to suit the style, and a pairing its kind of letter.
3. Ties are broken by a hash of the brief, so two similar briefs need not look the same, and one brief always does.
4. The second and third direction share no style, colours or pairing with the first.

There is no model in it. It does not know a brand, a market or a person; the reasons it prints are the ones it used. When the project already has a look, keep that and use the parts on their own.

## Add an entry

Add it to the file in `design/data/`, run `npm run check`, and look at it: `design "<a brief that fits>" --palette <id>` writes a preview. A colour system that looks like another one, or a style that differs only in its name, is not accepted.
