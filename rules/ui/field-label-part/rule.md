---
id: ui/field-label-part
title: A field of a component library has its Label part, or an aria-label.
severity: serious
check: static
applies:
  - jsx
stack:
  - react-aria
  - ark-ui
wcag:
  - 1.3.1
  - 4.1.2
level: A
skill: fe-react-aria
since: 1.1.0
sources:
  - title: React Aria, Quality, labeling
    url: https://react-aria.adobe.com/quality
  - title: Ark UI, Field
    url: https://ark-ui.com/docs/components/field
  - title: W3C, Forms tutorial, labels
    url: https://www.w3.org/WAI/tutorials/forms/labels/
---

## Why

The library connects the label, the field and the error for you, but only when the label part is there. A placeholder is not a label: it goes away with the first letter.

## Fix

Put `<Label>` (React Aria) or `<Select.Label>`, `<Field.Label>` (Ark UI) inside the root. When the design shows no label, as in a search field with a visible button, give the root an `aria-label`.

## Examples

```jsx
// bad
<TextField><Input placeholder="Email" /></TextField>
// good
<TextField><Label>Email</Label><Input /></TextField>
```
