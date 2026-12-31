<!-- Written by tools/docs.mjs from skills/frameworks/fe-react-aria/SKILL.md. Change the skill, not this page. -->

# React Aria Components (`fe-react-aria`)

Builds accessible React components on React Aria Components - labels, slots, render props, states by data attributes, collections and selection, forms with server errors, dates and locales. Use when a project imports from react-aria-components, react-aria or react-stately, when writing a combo box, date picker, table or drag and drop list, or when moving from the hooks to the components.

| | |
| --- | --- |
| Area | Frameworks and component libraries |
| Installed when the project has | `react-aria` |
| Loaded for files like | `**/*.jsx` `**/*.tsx` |
| Size (estimated tokens) | 82 always, 763 when used, 421 and 782 for the reference |
| Source | [SKILL.md](../../skills/frameworks/fe-react-aria/SKILL.md), [example.md](../../skills/frameworks/fe-react-aria/references/example.md), [react-aria.md](../../skills/frameworks/fe-react-aria/references/react-aria.md) |

## What it tells the agent

- A field holds `Label`, the input, `Text slot="description"` and `FieldError`; the library connects them (ui/field-label-part).
- No visible label means `aria-label`, and the type checker does not ask for it (a11y/control-name).
- Use `onPress` for actions; it works the same with mouse, touch, keyboard and screen reader.
- Style `data-hovered`, `data-pressed`, `data-focus-visible`, `data-selected`, `data-disabled`, not `:hover` and `:focus`.
- Items have an `id`; without children as text they need `textValue`, or typing a letter finds nothing.
- `slot` tells equal parts apart: `slot="close"`, `slot="increment"`, `slot="title"` (ui/keep-part-structure).
- Dates are values of `@internationalized/date`, never `Date`; the format follows `I18nProvider` (i18n/intl-format).
- A class of your own replaces the default `react-aria-…` class.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`ui/field-label-part`](../../rules/ui/field-label-part/rule.md) | serious | audit | A field of a component library has its Label part, or an aria-label. |
| [`ui/keep-part-structure`](../../rules/ui/keep-part-structure/rule.md) | serious | a person | Wrappers around library parts pass on the ref, all props and the state attributes. |
| [`a11y/control-name`](../../rules/a11y/control-name/rule.md) | critical | audit | Every button and link has an accessible name; icon-only controls get visually hidden text or aria-label. |
| [`i18n/intl-format`](../../rules/i18n/intl-format/rule.md) | moderate | audit | Dates, times, numbers and prices are formatted with Intl for the user's locale, never assembled from parts. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-react-aria
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-react-aria/)
