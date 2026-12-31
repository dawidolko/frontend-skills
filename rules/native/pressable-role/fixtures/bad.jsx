import { Pressable, Text } from 'react-native'

export const Save = ({ save }) => (
  <Pressable onPress={save}>
    <Text>Save the draft</Text>
  </Pressable>
)
