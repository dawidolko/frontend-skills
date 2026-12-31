import { Text, View } from 'react-native'

export const Total = ({ total, children }) => (
  <View style={{ gap: 4 }}>
    {/* the sum of the basket */}
    <Text>Total</Text>
    <Text>{total}</Text>
    {total > 100 && <Text>Free delivery</Text>}
    {children}
  </View>
)
