---
id: native/pressable-role
title: "A pressable says what it is: role='button', 'link', 'checkbox' or another role."
severity: moderate
check: static
applies:
  - jsx
stack:
  - react-native
wcag:
  - 4.1.2
level: A
skill: fe-react-native
since: 1.1.0
sources:
  - title: React Native, Accessibility, role
    url: https://reactnative.dev/docs/accessibility#role
  - title: React Native, Accessibility, accessibilityRole
    url: https://reactnative.dev/docs/accessibility#accessibilityrole
---

## Why

`Pressable` and the touchables have no role of their own. A screen reader reads the text and does not say that it can be activated, nor offers it in the list of controls.

## Fix

Set `role`: `button` for an action, `link` for navigation, `checkbox`, `switch` or `radio` with `aria-checked` for a choice. In a shared component set it once.

## Examples

```jsx
// bad
<Pressable onPress={save}><Text>Save</Text></Pressable>
// good
<Pressable role="button" onPress={save}><Text>Save</Text></Pressable>
```
