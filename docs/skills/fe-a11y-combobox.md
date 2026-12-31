<!-- Written by tools/docs.mjs from skills/accessibility/fe-a11y-combobox/SKILL.md. Change the skill, not this page. -->

# Combobox, listbox and custom select (`fe-a11y-combobox`)

Builds autocomplete inputs, searchable selects, select-only comboboxes and listboxes that work with keyboard and screen readers (WAI-ARIA APG Combobox and Listbox patterns), after checking whether a native select or datalist is enough. Use when building a typeahead, search suggestions, a custom select, a tag or recipient picker, or when asked "make this dropdown accessible".

| | |
| --- | --- |
| Area | Accessibility |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.html` `**/*.jsx` `**/*.tsx` `**/*.vue` `**/*.svelte` `**/*.astro` and more |
| Size (estimated tokens) | 82 always, 917 when used, 1167 and 510 for the reference |
| Source | [SKILL.md](../../skills/accessibility/fe-a11y-combobox/SKILL.md), [combobox.md](../../skills/accessibility/fe-a11y-combobox/references/combobox.md), [example.md](../../skills/accessibility/fe-a11y-combobox/references/example.md) |

## What it tells the agent

- Use a native `<select>` (or `<input list>` with `<datalist>`) unless filtering, rich options or async search are really needed.
- `role="combobox"` goes on the `<input>` itself, not on a wrapper (a11y/combobox-on-input).
- The combobox has `aria-expanded`, `aria-controls` pointing at the listbox, and `aria-autocomplete` (a11y/popup-button-expanded).
- Focus stays in the input; the highlighted option is `aria-activedescendant` with `aria-selected="true"` (a11y/combobox-keyboard).
- Down, Up, Enter, Escape and Alt+Down work as the APG pattern says (a11y/combobox-keyboard).
- Options hold only text and images, never buttons or links (a11y/option-no-interactive).
- The input has a visible `<label>`; a placeholder is not a label (a11y/input-label).
- Announce the result count in a polite live region after typing pauses (a11y/status-message-live).
- Options have unique ids, and the list does not close when the pointer moves over it.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`a11y/combobox-on-input`](../../rules/a11y/combobox-on-input/rule.md) | serious | audit | role="combobox" sits on the input itself (ARIA 1.2), not on a wrapper element that contains the input. |
| [`a11y/popup-button-expanded`](../../rules/a11y/popup-button-expanded/rule.md) | serious | audit | A control that opens a popup (aria-haspopup or role="combobox") has aria-expanded that follows the open state. |
| [`a11y/option-no-interactive`](../../rules/a11y/option-no-interactive/rule.md) | serious | audit | Options in a listbox or combobox popup hold only text and images, never links, buttons or fields. |
| [`a11y/combobox-keyboard`](../../rules/a11y/combobox-keyboard/rule.md) | serious | a person | A combobox keeps focus in the input, marks the highlighted option with aria-activedescendant and supports Down, Up, Enter and Escape. |
| [`a11y/input-label`](../../rules/a11y/input-label/rule.md) | critical | audit | Every form field has a programmatic label (label element, aria-label or aria-labelledby); a placeholder is not a label. |
| [`a11y/status-message-live`](../../rules/a11y/status-message-live/rule.md) | serious | a person | Messages that appear without moving focus (saved, results, errors, progress) are announced through a live region. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-a11y-combobox
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-a11y-combobox/)
