import { Input, TextField } from 'react-aria-components'
import { Select } from '@ark-ui/react/select'

export const Form = () => (
  <>
    <TextField>
      <Input placeholder="Email" />
    </TextField>
    <Select.Root>
      <Select.Control>
        <Select.Trigger />
      </Select.Control>
    </Select.Root>
  </>
)
