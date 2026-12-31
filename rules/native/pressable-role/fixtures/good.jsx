import { Pressable, Text } from 'react-native'

export const Save = ({ save, open, ...rest }) => (
  <>
    <Pressable role="button" onPress={save}>
      <Text>Save the draft</Text>
    </Pressable>
    <Pressable accessibilityRole="link" onPress={open}>
      <Text>Read the terms</Text>
    </Pressable>
    <Pressable {...rest} onPress={open}>
      <Text>Open</Text>
    </Pressable>
    <Pressable accessible={false} onPress={open}>
      <Text>The row around it is the control</Text>
    </Pressable>
  </>
)
