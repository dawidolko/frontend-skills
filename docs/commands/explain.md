# explain

A rule in full: why it exists, how to fix it, examples and sources. Or a skill: what it tells the agent, and which rules check it.

<!-- run: explain ux/disabled-submit -->
````text
$ npx github:dawidolko/frontend-skills explain ux/disabled-submit
ux/disabled-submit  (moderate, static)
The submit button stays enabled; submitting shows what is missing.

Why
A grey button does not say why it is grey. People look for the mistake alone, keyboard users cannot even reach the button, and a field filled in by autofill may leave the form "invalid" although it is complete.

Fix
Leave the button enabled, validate on submit, move focus to the first field with an error and explain each error next to its field. Disable only while a request is running, or better keep the button and ignore the second click.

Examples
```jsx
// bad
<button type="submit" disabled={!isValid}>Pay</button>
// good
<button type="submit" aria-disabled={isSubmitting}>{isSubmitting ? 'Paying…' : 'Pay €89'}</button>
```

Sources
- GOV.UK Design System, Button, disabled buttons: https://design-system.service.gov.uk/components/button/#disabled-buttons
- GOV.UK Design System, Recover from validation errors: https://design-system.service.gov.uk/patterns/validation/

Taught by the skill fe-form-ux.
````

With the name of a skill:

<!-- run: explain fe-color-system | lines: 24 -->
```text
$ npx github:dawidolko/frontend-skills explain fe-color-system
fe-color-system  (design, for projects with: web)
Builds a colour system with roles instead of loose hex values - an OKLCH palette, surfaces, text, borders, action and status colours, WCAG contrast worked out in the source, light and dark themes with color-scheme, and forced colours. Use when picking or changing colours, adding dark mode, fixing contrast or low-contrast findings, or theming a product for several brands.

Rules
- Name colours by job (surface, text, border, action, danger), not by hue, in components (design/colour-roles).
- Text needs 4.5:1, large text 3:1 (a11y/contrast-literal); borders of fields, icons and focus rings 3:1 (a11y/non-text-contrast).
- Compute contrast, never guess it: `frontend-skills contrast "#767676" "#fff"`.
- Colour is never the only sign: add a word, an icon or a pattern (a11y/no-color-only).
- One accent, for what can be pressed. Status colours only for status.
- Build steps in OKLCH, where equal lightness looks equally light.
- A dark theme has its own values: dark grey surfaces, lighter raised ones, calmer accents. Never invert.
- Set `color-scheme` with each theme (css/color-scheme-dark, css/light-dark-color-scheme).
- Check each pair in each theme, also hover, disabled, placeholder and text on images.

Checked by
  a11y/contrast-literal            static  Text and background colours that one rule sets together reach 4.5:1, or 3:1 for large text.
  a11y/no-color-only               browser Colour is never the only cue; errors, states, links in text and chart series also differ by text, icon, shape or underline.
  a11y/non-text-contrast           manual  Borders of fields, checkboxes, toggles, focus rings and meaningful icons have at least 3:1 contrast with their neighbours.
  css/color-scheme-dark            static  A site with a dark theme sets color-scheme, so form controls and scrollbars turn dark too.
  css/light-dark-color-scheme      static  A project that uses light-dark() declares color-scheme (light dark) on :root or in a meta tag, or the dark values never apply.
  design/colour-roles              manual  Each colour has a job; the accent marks what can be pressed, status colours mark status.
```

With a part of the [design library](../design-library.md):

<!-- run: explain pattern/slot-picker -->
```text
$ npx github:dawidolko/frontend-skills explain pattern/slot-picker
pattern/slot-picker  Slot picker

Parts, in this order
1. Who or what the visit is for
2. Days as a row, with weekday and date
3. Free times under each day
4. The next free slot, named in words
5. What happens after choosing

Why
People choose a day first and a time second; showing both at once saves a screen.

Avoid
A month calendar where most days are empty, and times that look free until the last step.

Check
Can the first free slot be found in five seconds without scrolling?

Rules
- a11y/target-size
- ux/current-location
```

In a project with a profile, the text names your own helpers: `rem-calc()` instead of "the rem function of the project". `--json` prints the same for a script. The names of old rules lead to the rule that replaced them.

## Exit codes

`0` found, `2` no rule, skill or part has this name; the message proposes some.
