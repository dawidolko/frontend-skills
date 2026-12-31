<!-- Written by tools/docs.mjs from skills/workflow/fe-component/SKILL.md. Change the skill, not this page. -->

# Build a component (`fe-component`)

Builds a new UI component the right way round in any stack - native semantics first, the keyboard model from the WAI-ARIA APG pattern, names and states, every visual state, responsive and reduced motion, the project helpers and tokens, tests by role, then the audit. Use when asked to create or rebuild a component (button, field, dialog, menu, tabs, card, table, toast) or a design-system part.

| | |
| --- | --- |
| Area | Workflow |
| Installed when the project has | any front end |
| Loaded for files like | `**/components/**` `**/ui/**` `**/*.jsx` `**/*.tsx` `**/*.vue` `**/*.svelte` and more |
| Size (estimated tokens) | 84 always, 1016 when used, 1297 and 511 for the reference |
| Source | [SKILL.md](../../skills/workflow/fe-component/SKILL.md), [component.md](../../skills/workflow/fe-component/references/component.md), [example.md](../../skills/workflow/fe-component/references/example.md) |

## What it tells the agent

- Look for an existing component or a UI library primitive before writing a new one.
- Start from the native element that does the job; add ARIA only where none exists (a11y/prefer-native-element).
- Interactive parts are `<button type="button">` or `<a href>`, never clickable `div`s (a11y/no-click-on-static, html/button-type).
- Every control has an accessible name, including icon-only ones (a11y/control-name).
- States are exposed with the right attribute (`aria-expanded`, `aria-pressed`, `aria-selected`, `aria-invalid`) (a11y/state-exposed).
- Follow the APG pattern's keyboard model for composite widgets; one Tab stop, arrows inside.
- Style every state: default, hover, `:focus-visible`, active, disabled, invalid, loading, empty (a11y/focus-visible).
- Use the project's tokens and helpers (`profile.helpers`) for sizes, colours and icons; no raw values.
- The component works from 320px wide, with 200% text, in dark mode and with reduced motion.
- Props pass through `id`, `className`/`class` and ARIA attributes; forward refs to the focusable element.
- Tests find it by role and name and cover keyboard use (test/query-by-role).

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`a11y/prefer-native-element`](../../rules/a11y/prefer-native-element/rule.md) | minor | audit | Use the native element instead of a role it already provides (button, a href, input, h1–h6, nav, main, ul, li). |
| [`a11y/control-name`](../../rules/a11y/control-name/rule.md) | critical | audit | Every button and link has an accessible name; icon-only controls get visually hidden text or aria-label. |
| [`a11y/no-click-on-static`](../../rules/a11y/no-click-on-static/rule.md) | serious | audit | A click handler belongs on a button or link; a static element with one also needs a role, tabindex and a key handler. |
| [`a11y/focus-visible`](../../rules/a11y/focus-visible/rule.md) | serious | audit | Never remove the focus outline without drawing a visible replacement for keyboard focus. |
| [`a11y/state-exposed`](../../rules/a11y/state-exposed/rule.md) | serious | a person | Custom toggles, disclosures and selections expose their state (aria-expanded, aria-pressed, aria-checked, aria-selected). |
| [`html/button-type`](../../rules/html/button-type/rule.md) | minor | audit | Every button states its type (button, submit or reset); the default is submit. |
| [`test/query-by-role`](../../rules/test/query-by-role/rule.md) | minor | a person | Tests find elements the way users do - getByRole with a name first, then label and text; test ids only as a last resort. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-component
```

It works together with [`fe-a11y-dialog`](fe-a11y-dialog.md), [`fe-a11y-menus`](fe-a11y-menus.md), [`fe-a11y-tabs-accordion`](fe-a11y-tabs-accordion.md), [`fe-a11y-combobox`](fe-a11y-combobox.md), [`fe-a11y-carousel-toast`](fe-a11y-carousel-toast.md), [`fe-a11y-tables`](fe-a11y-tables.md).

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-component/)
