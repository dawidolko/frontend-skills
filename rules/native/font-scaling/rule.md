---
id: native/font-scaling
title: "Text grows with the text size of the system: allowFontScaling stays on and no fixed height cuts it."
severity: serious
check: static
applies:
  - jsx
stack:
  - react-native
wcag:
  - 1.4.4
level: AA
skill: fe-react-native
since: 1.1.0
sources:
  - title: React Native, Text, allowFontScaling
    url: https://reactnative.dev/docs/text#allowfontscaling
  - title: Understanding WCAG 1.4.4 Resize Text
    url: https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html
---

## Why

People who need larger text set it once in the system. An app that switches scaling off is the one they cannot read.

## Fix

Remove `allowFontScaling={false}`. Where a very large size breaks a dense part, such as a tab bar, limit it with `maxFontSizeMultiplier` of 1.5 or more, and use `minHeight` instead of `height` around text.

## Examples

```jsx
// bad
<Text allowFontScaling={false}>Balance</Text>
// good
<Text maxFontSizeMultiplier={2}>Balance</Text>
```
