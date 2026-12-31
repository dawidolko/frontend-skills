---
id: native/safe-area
title: The safe area comes from react-native-safe-area-context, not from the deprecated SafeAreaView.
severity: serious
check: static
applies:
  - jsx
stack:
  - react-native
skill: fe-react-native
since: 1.1.0
sources:
  - title: React Native, SafeAreaView (deprecated)
    url: https://reactnative.dev/docs/safeareaview
  - title: Expo, react-native-safe-area-context
    url: https://docs.expo.dev/versions/latest/sdk/safe-area-context/
---

## Why

The `SafeAreaView` of React Native is deprecated and works on iOS only. On Android, where apps draw from edge to edge, the first row then lies under the status bar.

## Fix

Put `SafeAreaProvider` at the root and use `SafeAreaView` or `useSafeAreaInsets` from `react-native-safe-area-context`. Give lists the bottom inset as `contentContainerStyle` padding, so the content scrolls under the bar and ends above it.

## Examples

```jsx
// bad
import { SafeAreaView } from 'react-native'
// good
import { SafeAreaView } from 'react-native-safe-area-context'
```
