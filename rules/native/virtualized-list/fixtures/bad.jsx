import { ScrollView } from 'react-native'
import { Order } from './order'

export const Orders = ({ orders }) => (
  <ScrollView>
    {orders.map((order) => (
      <Order key={order.id} order={order} />
    ))}
  </ScrollView>
)
