# Worked example: a dialog in Solid

The task: "Show the details of a parcel in a dialog, with Kobalte."

## Bad

```tsx
import { Dialog } from '@kobalte/core/dialog'

export const Parcel = ({ parcel }) => (
  <Dialog>
    <Dialog.Trigger>Details</Dialog.Trigger>
    <Dialog.Content>
      <p>{parcel.place}</p>
    </Dialog.Content>
  </Dialog>
)
```

The audit reports `ui/dialog-title`.

## Good

```tsx
import { Dialog } from '@kobalte/core/dialog'

export const Parcel = (props) => (
  <Dialog>
    <Dialog.Trigger>Details of parcel {props.parcel.number}</Dialog.Trigger>
    <Dialog.Portal>
      <Dialog.Overlay class="overlay" />
      <Dialog.Content class="sheet">
        <Dialog.Title>Parcel {props.parcel.number}</Dialog.Title>
        <Dialog.Description>{props.parcel.place}</Dialog.Description>
        <Dialog.CloseButton>Close</Dialog.CloseButton>
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog>
)
```

## Why

- `Dialog.Title` names the dialog, and `Dialog.Description` is read right after it.
- Ten buttons called "Details" cannot be told apart in a list of buttons.
- Props taken apart stop following their source. That is Solid, not Kobalte, and it happens here most often.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `ui/dialog-title` and no `solid/no-destructured-props`.
- [ ] Escape closes, and the focus returns to the trigger.
- [ ] The styles use `data-expanded` and `data-closed`.
- [ ] The page behind does not scroll while the dialog is open.
