import { Input, Label, SearchField, TextField } from 'react-aria-components'
import { Select } from '@ark-ui/react/select'
import { RadioGroup } from './radio-group'

export const Form = ({ rest, children }) => (
  <>
    <TextField>
      <Label>Email</Label>
      <Input />
    </TextField>
    <SearchField aria-label="Search the orders">
      <Input />
    </SearchField>
    <TextField>{children}</TextField>
    <TextField {...rest}>
      <Input />
    </TextField>
    <TextField>
      <OurField />
    </TextField>
    <Select.Root>
      <Select.Label>Country</Select.Label>
      <Select.Control />
    </Select.Root>
    <RadioGroup />
  </>
)
