import { Dialog } from '@base-ui/react/dialog'
import { Tooltip } from 'radix-ui'

export const Edit = () => (
  <>
    <Dialog.Trigger render={<Button />}>Edit</Dialog.Trigger>
    <Tooltip.Trigger asChild>
      <button type="button">Help</button>
    </Tooltip.Trigger>
  </>
)
