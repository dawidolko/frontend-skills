import { Text } from 'react-native'

export const Balance = ({ sum }) => (
  <>
    <Text>{sum}</Text>
    <Text maxFontSizeMultiplier={2}>Balance</Text>
    <Text allowFontScaling>Today</Text>
  </>
)
