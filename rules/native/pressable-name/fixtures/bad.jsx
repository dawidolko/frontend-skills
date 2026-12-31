import { Image, Pressable, TouchableOpacity } from 'react-native'
import { TrashIcon } from './icons'

export const Tools = ({ remove, share }) => (
  <>
    <Pressable role="button" onPress={remove}>
      <TrashIcon />
    </Pressable>
    <TouchableOpacity accessibilityRole="button" onPress={share}>
      <Image source={require('./share.png')} />
    </TouchableOpacity>
  </>
)
