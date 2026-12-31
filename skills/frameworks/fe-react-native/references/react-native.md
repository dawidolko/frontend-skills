# React Native reference

Depth for `fe-react-native`. Checked 2026-12-31 with React Native 0.89 and Expo SDK 58.

## A button once [native/pressable-role] [native/pressable-name]

```tsx
import { Pressable, StyleSheet, Text, type PressableProps } from 'react-native'

type Props = PressableProps & { title: string; busy?: boolean }

export function Button({ title, busy = false, disabled, ...props }: Props) {
  return (
    <Pressable role="button" aria-busy={busy} disabled={disabled || busy} style={({ pressed }) => [styles.button, pressed && styles.pressed]} {...props}>
      <Text style={styles.title}>{title}</Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  button: { minHeight: 48, justifyContent: 'center', paddingHorizontal: 20, borderRadius: 10, backgroundColor: '#005e55' },
  pressed: { opacity: 0.8 },
  title: { color: '#ffffff', fontSize: 17, fontWeight: '600' }
})
```

## Properties for screen readers

| Need | Write |
| --- | --- |
| Group a row into one stop | `accessible` on the row, with a label |
| Hide decoration | `aria-hidden`, or `alt=""` on an image |
| A changing message | `aria-live="polite"` on Android, `AccessibilityInfo.announceForAccessibility` on iOS |
| A modal | `aria-modal` on iOS; on Android use `Modal` or the navigator |
| A swipe or long press | the same action in `accessibilityActions` |

## Lists [native/virtualized-list]

```tsx
const renderOrder = ({ item }: { item: Order }) => <OrderRow order={item} />

<FlatList
  data={orders}
  keyExtractor={(order) => order.id}
  renderItem={renderOrder}
  ListHeaderComponent={Header}
  ListEmptyComponent={<Empty title="No orders yet" action="Add the first one" />}
  contentContainerStyle={{ paddingBottom: insets.bottom }}
/>
```

- `memo` on the row and no new functions in `renderItem`.
- `getItemLayout` when all rows have the same height; jumping to a row is then exact.
- Ask for images in the size of the row, from a library with a cache.
- A `FlatList` inside a vertical `ScrollView` loses its virtualization. Put what stands above into the header.

## Insets and keyboard [native/safe-area]

- `SafeAreaProvider` at the root; a screen with a header needs only the bottom edge.
- `KeyboardAvoidingView` with `behavior="padding"` on iOS. A long form scrolls to the field: `keyboardShouldPersistTaps="handled"` lets the first tap on a button count.

## Motion

```tsx
const [still, setStill] = useState(false)
useEffect(() => {
  AccessibilityInfo.isReduceMotionEnabled().then(setStill)
  const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setStill)
  return () => sub.remove()
}, [])
```

With `Animated` set `useNativeDriver: true`. In Reanimated keep the work in worklets, and use its `useReducedMotion`.

## From the web

| Habit | Here |
| --- | --- |
| `className` and cascade | `StyleSheet`; only text styles inherit, and only inside `Text` |
| `display: flex` in a row | flex is always on, and the direction is `column` |
| `:hover`, `cursor` | `pressed`, and hover only for a mouse on a tablet |
| `vh`, media queries | `flex`, `useWindowDimensions` |
| `onClick` on anything | `Pressable` with a role |
| `localStorage` for a token | `expo-secure-store` or the keychain |
| `<a href>` | the `Link` of the router, or `Linking.openURL` |

## Sources

- React Native, Accessibility: https://reactnative.dev/docs/accessibility
- React Native, Optimizing FlatList Configuration: https://reactnative.dev/docs/optimizing-flatlist-configuration
- React Native, Pressable: https://reactnative.dev/docs/pressable
- React Native, AccessibilityInfo: https://reactnative.dev/docs/accessibilityinfo
- Expo, Safe areas: https://docs.expo.dev/develop/user-interface/safe-areas/
- Android, Touch target size: https://support.google.com/accessibility/android/answer/7101858
