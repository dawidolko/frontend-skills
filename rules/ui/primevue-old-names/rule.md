---
id: ui/primevue-old-names
title: PrimeVue components are imported by their present names.
severity: serious
check: static
applies:
  - vue
  - jsx
stack:
  - primevue
skill: fe-primevue
since: 1.1.0
sources:
  - title: PrimeVue, Migration to v5
    url: https://primevue.dev/migration/v5
  - title: PrimeVue, Migration to v4
    url: https://primevue.dev/migration/v4
---

## Why

Version 4 renamed a group of components and version 5 removed the old names. A model that learned from old code still writes `primevue/dropdown`, and the build stops or, worse, an old copy is installed.

## Fix

Use the new component: DatePicker, Select, InputTags, ToggleSwitch, Popover, Tabs, Message. Presets come from `@primeuix/themes`. Check the props after the rename, for example `overlayClass` instead of `panelClass`.

## Examples

```jsx
// bad
import Dropdown from 'primevue/dropdown'
// good
import Select from 'primevue/select'
```
