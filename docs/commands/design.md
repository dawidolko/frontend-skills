# design

From one line to a design system: a direction with its reasons, colours, type, tokens, instructions for the agent and a page you can look at. It uses no model and no network. Words of the brief are looked up in lists, and the parts come from the [design library](../design-library.md) of this repository, so the same brief always gives the same files.

<!-- run: design "clinic booking, calm, for older people" -->
```text
$ npx github:dawidolko/frontend-skills design "clinic booking, calm, for older people"
Lipowa Clinic: Quiet care, in Spruce paper, set in Every letter different
  style    You asked for calm. People arrive worried, tired or unsure. One question at a time, a lot of room, no surprise.
  palette  Teal that keeps distance from both the green of success and the blue of links.
  type     Letters that are easy to mix up (I, l, 1, O, 0) have different shapes, which matters most to people with low vision.
  reading  For older or low-vision readers: text from 20 px, controls from 52 px, and 7:1 contrast for running text (WCAG AAA) instead of 4.5:1.
  contrast 80 pairs of text and background measured in light and dark, all pass level AAA; the closest is 7.06:1 where 7:1 is needed
  note     Not used from the brief: booking

Directions (take another with --pick):
  1 * Quiet care, Spruce paper, Every letter different                 style/quiet-care palette/spruce-paper type/hyperlegible
  2   Public counter, Lemon balm, Quiet page                           style/civic-form palette/citrus-clinic type/spectral-inclusive
  3   Reading room, Harbour morning, Night reader                      style/reading-room palette/harbour-morning type/literata-figtree

Wrote 6 files: design-system/DESIGN.md, design-system/tokens.css, design-system/components.css, design-system/theme.css, design-system/tokens.json, design-system/preview.html
Open design-system/preview.html in a browser, and tell your agent to read design-system/DESIGN.md before it builds a page.
```text
```

Words the command did not understand are listed, so you see what had no effect. Without a brief it asks three questions on a terminal; in a script it stops with exit code 2.

## What it writes

| File | For |
| --- | --- |
| `DESIGN.md` | the agent: values in the front matter, then what each colour is for, type, spacing, the patterns of this product, what to write in each state, components, what to avoid. The sections follow the public [DESIGN.md format](https://github.com/google-labs-code/design.md) |
| `tokens.css` | CSS variables for light and dark |
| `tokens.json` | design tools and other platforms, in the [Design Tokens format 2025.10](https://www.designtokens.org/tr/2025.10/format/) |
| `theme.css` | Tailwind CSS 4: `bg-paper`, `text-ink`, `rounded-block` and so on |
| `components.css` | button, field, card, table, notice, empty state, dialog on these variables |
| `components.tsx` or `Base*.vue`, `EmptyState.vue`, `ErrorNotice.vue` | the same parts for React or Vue, with labels, errors and focus done |
| `preview.html` | you |
| `design.json` | the command: the brief, the choices and a checksum per file |

Every pair of text and background is measured with the engine behind [`contrast`](contrast.md), in both themes, before a file is written. A brief for older or low-vision readers gets larger type, larger controls and 7:1 instead of 4.5:1.

## Change the result

- `--pick 2` takes the second direction, `--style`, `--palette` and `--type` fix one part. Find them with [`search`](search.md) and read them with [`explain`](explain.md).
- `--brand "#0b5fff"` builds the colours around the one you already have.
- `design` without a brief makes the files again from `design.json`, for example after an update.
- A file you changed is never replaced: the command names it, writes nothing and ends with exit code 1. `--force` replaces it, `--out other-folder` writes beside it.

<!-- run: design --help -->
```text
$ npx github:dawidolko/frontend-skills design --help
Usage: frontend-skills design "<brief>" [options]

A brief is one line: what it is, how it should feel, who it is for. English and Polish work.
  frontend-skills design "clinic booking, calm, for older people"

  --out <dir>          where to write, inside the project (default design-system)
  --stack <name>       components for css | react | vue (default: what the project uses)
  --pick <1-3>         take the second or third direction instead of the first
  --style <id>         fix the style; --palette <id> the colours, --type <id> the pairing
  --brand <colour>     build the colours around the colour of a brand, for example "#0b5fff"
  --scheme <name>      which theme comes first: light | dark (both are always written)
  --name <text>        the name on the preview page
  --web-fonts          link the fonts from Google Fonts in the preview (default: only after a click)
  --dry-run            show the directions and the files, write nothing
  --force              replace files that were changed by hand
  --json               print the result as JSON

Look into the library with: search palette warm, search style editorial, explain palette/spruce-paper
```

## Exit codes

`0` the files are there, `1` a file was changed by hand and nothing was written, `2` the brief or an option could not be read.

Skills that work from these files: [`fe-ui-craft`](../skills/fe-ui-craft.md), [`fe-color-system`](../skills/fe-color-system.md), [`fe-typography`](../skills/fe-typography.md), [`fe-design-tokens`](../skills/fe-design-tokens.md).
