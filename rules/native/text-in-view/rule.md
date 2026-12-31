---
id: native/text-in-view
title: Text stands inside a Text component, never directly inside a View.
severity: critical
check: static
applies:
  - jsx
stack:
  - react-native
skill: fe-react-native
since: 1.1.0
sources:
  - title: React Native, Text, containers
    url: https://reactnative.dev/docs/text#containers
  - title: React Native, Core Components
    url: https://reactnative.dev/docs/intro-react-native-components
---

## Why

There are no text nodes in a View. A bare word or a stray full stop between two elements stops the app with "Text strings must be rendered within a <Text> component".

## Fix

Wrap the words in `<Text>`. Check also `{count && <Badge />}`: with `count` 0 the number itself is rendered; write `{count > 0 && <Badge />}`.

## Examples

```jsx
// bad
<View>Total: {total}</View>
// good
<View><Text>Total: {total}</Text></View>
```
