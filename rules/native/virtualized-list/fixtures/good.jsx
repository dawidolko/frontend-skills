import { FlatList, ScrollView, Text } from 'react-native'
import { Order } from './order'

const renderOrder = ({ item }) => <Order order={item} />

export const Orders = ({ orders, tabs }) => (
  <>
    <ScrollView horizontal>
      {tabs.map((tab) => (
        <Text key={tab}>{tab}</Text>
      ))}
    </ScrollView>
    <FlatList data={orders} keyExtractor={(order) => order.id} renderItem={renderOrder} />
    <ScrollView>
      <Text>Terms</Text>
    </ScrollView>
  </>
)
