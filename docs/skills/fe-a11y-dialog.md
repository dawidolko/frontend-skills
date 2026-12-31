<!-- Written by tools/docs.mjs from skills/accessibility/fe-a11y-dialog/SKILL.md. Change the skill, not this page. -->

# Dialogs and modals (`fe-a11y-dialog`)

Builds modal and non-modal dialogs, alert dialogs, drawers and confirmations that work with keyboard and screen readers (WAI-ARIA APG Dialog pattern) on the native dialog element - name, initial focus, inert background, Escape, focus return. Use when adding a modal, popup, drawer, lightbox, cookie or confirm dialog in any stack, or when asked "make this modal accessible".

| | |
| --- | --- |
| Area | Accessibility |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.html` `**/*.jsx` `**/*.tsx` `**/*.vue` `**/*.svelte` `**/*.astro` and more |
| Size (estimated tokens) | 82 always, 902 when used, 1280 and 490 for the reference |
| Source | [SKILL.md](../../skills/accessibility/fe-a11y-dialog/SKILL.md), [dialog.md](../../skills/accessibility/fe-a11y-dialog/references/dialog.md), [example.md](../../skills/accessibility/fe-a11y-dialog/references/example.md) |

## What it tells the agent

- Use `<dialog>` with `showModal()` for modals and `show()` for non-modal ones, not a `div role="dialog"` (a11y/dialog-native).
- Every dialog has a name: `aria-labelledby` pointing at its visible heading (a11y/dialog-name).
- On open, focus goes inside; Tab stays inside a modal; Escape closes; on close, focus returns to the trigger (a11y/dialog-focus).
- The page behind a modal is inert, never just `aria-hidden` over focusable content (a11y/aria-hidden-focusable).
- Only an open modal keeps focus inside; a closed one releases it (a11y/no-keyboard-trap).
- A visible close or cancel button is inside the dialog and in the Tab order.
- Confirmations of destructive actions use `role="alertdialog"` with `aria-describedby` on the message, and focus the safe choice.
- Do not open a modal on page load or on hover; open it from a user action.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`a11y/dialog-native`](../../rules/a11y/dialog-native/rule.md) | minor | audit | Build dialogs on the native &lt;dialog> element opened with showModal() rather than a div with role="dialog". |
| [`a11y/dialog-name`](../../rules/a11y/dialog-name/rule.md) | serious | audit | Every dialog has an accessible name, usually aria-labelledby pointing at its visible heading. |
| [`a11y/dialog-focus`](../../rules/a11y/dialog-focus/rule.md) | serious | a person | A modal moves focus inside on open, keeps Tab inside, closes on Escape, and returns focus to the control that opened it. |
| [`a11y/aria-hidden-focusable`](../../rules/a11y/aria-hidden-focusable/rule.md) | serious | audit | aria-hidden="true" is never on a focusable element or on an element that contains one. |
| [`a11y/no-keyboard-trap`](../../rules/a11y/no-keyboard-trap/rule.md) | critical | a person | Keyboard focus can always leave a component with Tab, Shift+Tab or Escape; only an open modal keeps focus inside. |
| [`js/no-native-dialogs`](../../rules/js/no-native-dialogs/rule.md) | moderate | audit | The page asks and informs with its own dialog or status message, not with alert, confirm or prompt. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-a11y-dialog
```

It works together with [`fe-popovers`](fe-popovers.md).

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-a11y-dialog/)
