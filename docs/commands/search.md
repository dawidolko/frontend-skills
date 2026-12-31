# search

Finds rules, skills and parts of the [design library](../design-library.md) by words, when you do not know the id.

<!-- run: search focus dialog --limit 6 -->
```text
$ npx github:dawidolko/frontend-skills search focus dialog --limit 6
rule   a11y/dialog-focus                  A modal moves focus inside on open, keeps Tab inside, closes on Escape, and returns focus to the control that opened it.
skill  fe-a11y-dialog                     Dialogs and modals
rule   a11y/dialog-native                 Build dialogs on the native <dialog> element opened with showModal() rather than a div with role="dialog".
skill  fe-a11y-keyboard                   Keyboard access and focus
rule   a11y/no-keyboard-trap              Keyboard focus can always leave a component with Tab, Shift+Tab or Escape; only an open modal keeps focus inside.
rule   css/closed-overlay-display         display is never set on a dialog or a popover itself, only on its open state ([open], :popover-open), so a closed one stays hidden.
19 more (--limit 25).
Read one with: frontend-skills explain a11y/dialog-focus
```

<!-- run: search dark theme --skills -->
```text
$ npx github:dawidolko/frontend-skills search dark theme --skills
skill  fe-a11y-visual                     Contrast, colour, size and reflow
skill  fe-color-system                    Colour system
skill  fe-design-tokens                   Design tokens
skill  fe-css-modern                      Modern CSS features
skill  fe-primevue                        PrimeVue
skill  fe-vuetify                         Vuetify
skill  fe-a11y-testing                    Accessibility testing
skill  fe-charts                          Charts
skill  fe-sass                            Sass (SCSS)
Read one with: frontend-skills explain fe-a11y-visual
```

A kind of the library is a word too: `palette`, `type`, `style`, `pattern`, `chart` or `copy`.

<!-- run: search palette calm health --limit 5 -->
```text
$ npx github:dawidolko/frontend-skills search palette calm health --limit 5
palette palette/apricot-steel              Apricot and steel: Warm page, cool actions: friendly without looking like a bakery.
palette palette/cinder-rose                Cinder rose: The pink of raw clay with dark brown actions: warm, but neither cream nor terracotta.
palette palette/citrus-clinic              Lemon balm: Blue-green actions on white with a lemon band: clean, but not cold.
palette palette/harbour-morning            Harbour morning: Blue-grey paper with a signal orange used once per screen, like a buoy.
palette palette/linden                     Linden: Leaf green on a page with a breath of yellow: calm without the hospital blue everybody uses.
3 more (--limit 8).
Read one with: frontend-skills explain palette/apricot-steel
```

Every word must occur, at the beginning of a word: `label` finds "labels". `--rules`, `--skills` and `--library` limit the kind, `--limit` the number, `--json` prints the hits for a script.

Continue with [`explain`](explain.md). In the browser: [the dictionary on the website](https://skills.dawidolko.pl/rules/).

## Exit codes

`0` something was found, `1` nothing, `2` no word was given.
