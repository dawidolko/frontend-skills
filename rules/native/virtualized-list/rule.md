---
id: native/virtualized-list
title: A long list is a FlatList or SectionList, not .map() inside a ScrollView.
severity: moderate
check: static
applies:
  - jsx
stack:
  - react-native
skill: fe-react-native
since: 1.1.0
sources:
  - title: React Native, ScrollView
    url: https://reactnative.dev/docs/scrollview
  - title: React Native, Optimizing FlatList Configuration
    url: https://reactnative.dev/docs/optimizing-flatlist-configuration
---

## Why

A ScrollView renders every child at once, also those far below the screen. With data that grows, opening the screen gets slower and memory climbs.

## Fix

Use `FlatList` (or `SectionList`) with `keyExtractor`, and what stood above the list as `ListHeaderComponent`. A short list of fixed length, such as five filters, may stay: say so with `fs-ignore native/virtualized-list` and the reason.

## Examples

```jsx
// bad
<ScrollView>{orders.map((o) => <Order key={o.id} order={o} />)}</ScrollView>
// good
<FlatList data={orders} keyExtractor={(o) => o.id} renderItem={renderOrder} />
```
