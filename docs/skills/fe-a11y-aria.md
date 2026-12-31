<!-- Written by tools/docs.mjs from skills/accessibility/fe-a11y-aria/SKILL.md. Change the skill, not this page. -->

# ARIA, names and live regions (`fe-a11y-aria`)

Gets names, roles, states and announcements right in any stack to WCAG 2.2 AA as a target - native elements before ARIA, accessible names for icon buttons and links, valid roles and aria-* attributes, aria-hidden used safely, state attributes, live regions for status messages. Use when adding ARIA, building a custom control or toast, labelling icons, or when asked "what will a screen reader say".

| | |
| --- | --- |
| Area | Accessibility |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.html` `**/*.jsx` `**/*.tsx` `**/*.vue` `**/*.svelte` `**/*.astro` and more |
| Size (estimated tokens) | 91 always, 1128 when used, 1372 and 373 for the reference |
| Source | [SKILL.md](../../skills/accessibility/fe-a11y-aria/SKILL.md), [aria.md](../../skills/accessibility/fe-a11y-aria/references/aria.md), [example.md](../../skills/accessibility/fe-a11y-aria/references/example.md) |

## What it tells the agent

- Every button and link has a name; icon-only controls get hidden text or `aria-label`, the icon `aria-hidden="true"` (a11y/control-name).
- Use the native element before a role: `<button>`, `<a href>`, `<input type="checkbox">`, `<nav>`, `<h2>` (a11y/prefer-native-element).
- Roles and `aria-*` names must exist in WAI-ARIA 1.2: `aria-labelledby`, never `aria-labeledby` (a11y/aria-valid).
- Never `aria-hidden="true"` on anything focusable or around it; use `inert` or `hidden` (a11y/aria-hidden-focusable).
- Never `aria-label` on a plain `div`, `span` or `p`; label the control or give a fitting role (a11y/aria-label-generic).
- Ids in `aria-labelledby` and `aria-describedby` exist once on the page; generate them with `useId()` (a11y/aria-ref-exists).
- Custom toggles expose state: `aria-expanded`, `aria-pressed`, `aria-checked`, `aria-selected`, `aria-current` (a11y/state-exposed).
- Status messages go into a live region that exists before the text: `role="status"`, `role="alert"` only for urgent errors (a11y/status-message-live).
- The accessible name contains the visible label, best at its start (WCAG 2.5.3); never replace visible words with different ones.
- Never put ARIA on an element to change its look; ARIA changes only what is announced.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`a11y/control-name`](../../rules/a11y/control-name/rule.md) | critical | audit | Every button and link has an accessible name; icon-only controls get visually hidden text or aria-label. |
| [`a11y/prefer-native-element`](../../rules/a11y/prefer-native-element/rule.md) | minor | audit | Use the native element instead of a role it already provides (button, a href, input, h1–h6, nav, main, ul, li). |
| [`a11y/aria-valid`](../../rules/a11y/aria-valid/rule.md) | serious | audit | Every role value is a real WAI-ARIA role and every aria-* attribute name exists (aria-labelledby, not aria-labeledby). |
| [`a11y/aria-hidden-focusable`](../../rules/a11y/aria-hidden-focusable/rule.md) | serious | audit | aria-hidden="true" is never on a focusable element or on an element that contains one. |
| [`a11y/aria-label-generic`](../../rules/a11y/aria-label-generic/rule.md) | serious | audit | aria-label and aria-labelledby go on controls, landmarks and named roles, never on a plain div, span or p. |
| [`a11y/aria-ref-exists`](../../rules/a11y/aria-ref-exists/rule.md) | serious | audit | Ids named in aria-labelledby, aria-describedby and aria-errormessage exist in the page and are unique. |
| [`a11y/state-exposed`](../../rules/a11y/state-exposed/rule.md) | serious | a person | Custom toggles, disclosures and selections expose their state (aria-expanded, aria-pressed, aria-checked, aria-selected). |
| [`a11y/status-message-live`](../../rules/a11y/status-message-live/rule.md) | serious | a person | Messages that appear without moving focus (saved, results, errors, progress) are announced through a live region. |
| [`a11y/nested-interactive`](../../rules/a11y/nested-interactive/rule.md) | serious | audit | A button or link holds no other control: no link in a button, no button in a link, no input in either. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-a11y-aria
```

It works together with [`fe-a11y-dialog`](fe-a11y-dialog.md), [`fe-a11y-menus`](fe-a11y-menus.md), [`fe-a11y-tabs-accordion`](fe-a11y-tabs-accordion.md), [`fe-a11y-combobox`](fe-a11y-combobox.md).

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-a11y-aria/)
