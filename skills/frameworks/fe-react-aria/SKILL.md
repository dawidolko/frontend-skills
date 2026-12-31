---
name: fe-react-aria
description: Builds accessible React components on React Aria Components - labels, slots, render props, states by data attributes, collections and selection, forms with server errors, dates and locales. Use when a project imports from react-aria-components, react-aria or react-stately, when writing a combo box, date picker, table or drag and drop list, or when moving from the hooks to the components.
license: MIT
compatibility: Any agent that reads Agent Skills. The audit command needs Node.js 20 or newer.
metadata:
  title: React Aria Components
  area: frameworks
  lane: B
  requires: react-aria
  globs: "**/*.jsx **/*.tsx"
  rules: "ui/field-label-part ui/keep-part-structure a11y/control-name i18n/intl-format"
  version: 1.0.1
---

# React Aria Components

Read `.frontend-skills/profile.json` and `.frontend-skills/lessons.md` first when they exist; a confirmed lesson wins over this skill.

## Rules

- A field holds `Label`, the input, `Text slot="description"` and `FieldError`; the library connects them (ui/field-label-part).
- No visible label means `aria-label`, and the type checker does not ask for it (a11y/control-name).
- Use `onPress` for actions; it works the same with mouse, touch, keyboard and screen reader.
- Style `data-hovered`, `data-pressed`, `data-focus-visible`, `data-selected`, `data-disabled`, not `:hover` and `:focus`.
- Items have an `id`; without children as text they need `textValue`, or typing a letter finds nothing.
- `slot` tells equal parts apart: `slot="close"`, `slot="increment"`, `slot="title"` (ui/keep-part-structure).
- Dates are values of `@internationalized/date`, never `Date`; the format follows `I18nProvider` (i18n/intl-format).
- A class of your own replaces the default `react-aria-…` class.

## Do this

1. Look for the component first: `https://react-aria.adobe.com/llms.txt`. Take the hooks only when no component fits.
2. Copy its structure and write one wrapper with `label`, `description`, `errorMessage` as props.
3. Set the locale once with `I18nProvider`, and `lang` and `dir` on `<html>` from `useLocale`.
4. Give links your router through `RouterProvider`, so items with `href` do not reload the page.
5. Show errors of the server with `validationErrors` on `Form`, by the `name` of the field.
6. Try it with a keyboard and with a screen reader; the known false alarms of automatic tools are on the wiki of the project.

## Check

- `npx github:dawidolko/frontend-skills audit --changed` finds fields without a label part.
- By hand: arrows and typing in every list, a date typed instead of picked, right-to-left once.

## References

- [references/react-aria.md](references/react-aria.md): a field wrapper, slots, collections, forms, dates and when to drop to hooks. Read it when you write a wrapper or a list.
- [references/example.md](references/example.md): a date field that knows the calendar of the person, bad and good side by side with the reasons, and a checklist to run. Read it before the first change of this kind.
