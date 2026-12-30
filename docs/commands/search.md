# search

Finds rules and skills by words, when you do not know the id.

<!-- run: search focus dialog --limit 6 -->
```text
$ npx github:dawidolko/frontend-skills search focus dialog --limit 6
rule   a11y/dialog-focus                  A modal moves focus inside on open, keeps Tab inside, closes on Escape, and returns focus to the control that opened it.
skill  fe-a11y-dialog                     Dialogs and modals
rule   a11y/dialog-native                 Build dialogs on the native <dialog> element opened with showModal() rather than a div with role="dialog".
skill  fe-a11y-keyboard                   Keyboard access and focus
rule   a11y/no-keyboard-trap              Keyboard focus can always leave a component with Tab, Shift+Tab or Escape; only an open modal keeps focus inside.
rule   css/closed-overlay-display         display is never set on a dialog or a popover itself, only on its open state ([open], :popover-open), so a closed one stays hidden.
17 more (--limit 23).
Read one with: frontend-skills explain a11y/dialog-focus
```

<!-- run: search dark theme --skills -->
```text
$ npx github:dawidolko/frontend-skills search dark theme --skills
skill  fe-a11y-visual                     Contrast, colour, size and reflow
skill  fe-color-system                    Colour system
skill  fe-design-tokens                   Design tokens
skill  fe-css-modern                      Modern CSS features
skill  fe-a11y-testing                    Accessibility testing
skill  fe-charts                          Charts
skill  fe-sass                            Sass (SCSS)
Read one with: frontend-skills explain fe-a11y-visual
```

Every word must occur, at the beginning of a word: `label` finds "labels". `--rules` and `--skills` limit the kind, `--limit` the number, `--json` prints the hits for a script.

Continue with [`explain`](explain.md). In the browser: [the dictionary on the website](https://skills.dawidolko.pl/rules/).

## Exit codes

`0` something was found, `1` nothing, `2` no word was given.
