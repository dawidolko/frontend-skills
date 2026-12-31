---
id: native/pressable-name
title: A pressable that shows only an icon or an image has an accessibility label.
severity: serious
check: static
applies:
  - jsx
stack:
  - react-native
wcag:
  - 1.1.1
  - 4.1.2
level: A
skill: fe-react-native
since: 1.1.0
sources:
  - title: React Native, Accessibility
    url: https://reactnative.dev/docs/accessibility
  - title: React Native, Pressable
    url: https://reactnative.dev/docs/pressable
  - title: Understanding WCAG 4.1.2 Name, Role, Value
    url: https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html
---

## Why

VoiceOver and TalkBack read the text inside a pressable. An icon has none, so the person hears "button", or nothing, and has to guess.

## Fix

Add `accessibilityLabel` (or `aria-label`) with the action and its object, "Delete the photo", not the name of the picture, "trash".

## Examples

```jsx
// bad
<Pressable role="button" onPress={remove}><TrashIcon /></Pressable>
// good
<Pressable role="button" accessibilityLabel="Delete the photo" onPress={remove}><TrashIcon /></Pressable>
```
