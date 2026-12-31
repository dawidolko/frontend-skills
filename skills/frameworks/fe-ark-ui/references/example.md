# Worked example: a dialog with one field

The task: "Let people change the street of their address, with Ark UI."

## Bad

```tsx
import { Dialog, Field } from '@ark-ui/react'

export const Address = () => (
  <Dialog.Root>
    <Dialog.Trigger asChild>
      <span>Change</span> address
    </Dialog.Trigger>
    <Dialog.Content>
      <Field.Root>
        <Field.Input name="street" />
      </Field.Root>
    </Dialog.Content>
  </Dialog.Root>
)
```

The audit reports `ui/as-child-single`, `ui/dialog-title`, `ui/field-label-part`.

## Good

```tsx
import { Dialog, Field, Portal } from '@ark-ui/react'

export const Address = () => (
  <Dialog.Root>
    <Dialog.Trigger>Change address</Dialog.Trigger>
    <Portal>
      <Dialog.Backdrop />
      <Dialog.Positioner>
        <Dialog.Content>
          <Dialog.Title>Delivery address</Dialog.Title>
          <Field.Root required>
            <Field.Label>Street and number</Field.Label>
            <Field.Input name="street" autoComplete="street-address" />
            <Field.ErrorText>Write the street and the number.</Field.ErrorText>
          </Field.Root>
          <Dialog.CloseTrigger>Close</Dialog.CloseTrigger>
        </Dialog.Content>
      </Dialog.Positioner>
    </Portal>
  </Dialog.Root>
)
```

## Why

- `asChild` gives the behaviour to one child. With two of them, or with text beside it, there is nothing to give it to.
- `Dialog.Title` names the dialog, and `Field.Label` names the field. Ark connects them by id, but only when they are there.
- `Positioner` and `Backdrop` are parts of their own. Left out, the dialog has no place on the screen and the page behind stays active to the eye.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `ui/dialog-title` and no `ui/field-label-part`.
- [ ] The styles use `data-scope`, `data-part` and `data-state`, not the order of elements.
- [ ] Escape closes the dialog, and the focus goes back to the trigger.
- [ ] The wrong field shows its message and is announced with it.
