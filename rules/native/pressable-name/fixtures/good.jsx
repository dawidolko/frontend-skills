import { Image, Pressable, Text } from 'react-native'
import { TrashIcon } from './icons'

export const Tools = ({ remove, share, row, props }) => (
  <>
    <Pressable role="button" accessibilityLabel="Delete the photo" onPress={remove}>
      <TrashIcon />
    </Pressable>
    <Pressable role="button" onPress={share}>
      <Image source={require('./share.png')} />
      <Text>Share</Text>
    </Pressable>
    <Pressable role="button" onPress={share}>
      <Image alt="Share the photo" source={require('./share.png')} />
    </Pressable>
    <Pressable role="button" onPress={row.open}>{row.content}</Pressable>
    <Pressable {...props}><TrashIcon /></Pressable>
    <Pressable role="button" onPress={share}><ShareRow /></Pressable>
  </>
)
