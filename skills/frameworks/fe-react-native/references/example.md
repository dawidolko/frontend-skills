# Worked example: a list of orders in an app

The task: "Show the orders with a button to repeat one." It was written the way it would be on the web.

## Bad

```tsx
import { Image, ScrollView, TouchableOpacity, View } from 'react-native'

export const Orders = ({ orders, repeat }) => (
  <ScrollView>
    {orders.map((order, i) => (
      <View key={i}>
        {order.name}
        <TouchableOpacity onPress={() => repeat(order.id)}>
          <Image source={require('./repeat.png')} />
        </TouchableOpacity>
      </View>
    ))}
  </ScrollView>
)
```

The audit reports `native/pressable-name`, `native/pressable-role`, `native/virtualized-list`. A person or the agent checks `native/platform-habits`.

## Good

```tsx
import { FlatList, Image, Pressable, Text, View } from 'react-native'

const OrderRow = ({ order, repeat }) => (
  <View>
    <Text>{order.name}</Text>
    <Pressable role="button" aria-label={`Order ${order.name} again`} hitSlop={12} onPress={() => repeat(order.id)}>
      <Image source={require('./repeat.png')} />
    </Pressable>
  </View>
)

export const Orders = ({ orders, repeat }) => (
  <FlatList
    data={orders}
    keyExtractor={(order) => order.id}
    renderItem={({ item }) => <OrderRow order={item} repeat={repeat} />}
    ListEmptyComponent={<Text>No orders yet.</Text>}
  />
)
```

## Why

- Text outside `Text` stops the app with an error.
- `ScrollView` draws every row at once. `FlatList` draws what is on the screen and a little more.
- An image in a touchable has no name, and a touchable has no role. VoiceOver said nothing useful.
- `hitSlop` makes the target bigger than the small picture.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no finding under `native/`.
- [ ] Swipe through the screen with VoiceOver and TalkBack: each stop says a name and a role.
- [ ] Set the largest text size of the system: nothing is cut.
- [ ] Seen on a phone with a notch and on one with buttons at the bottom.
