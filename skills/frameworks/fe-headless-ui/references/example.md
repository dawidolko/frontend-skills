# Worked example: a dialog that has a name

The task: "Ask before leaving the page, with Headless UI."

## Bad

```jsx
import { Dialog, DialogPanel } from '@headlessui/react'

export function Leave({ open, onStay }) {
  return (
    <Dialog open={open} onClose={onStay}>
      <DialogPanel>
        <p>You have unsaved changes.</p>
        <button type="button" onClick={onStay}>Stay</button>
      </DialogPanel>
    </Dialog>
  )
}
```

The audit reports `ui/dialog-title`.

## Good

```jsx
import { Description, Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react'

export function Leave({ open, onStay, onLeave }) {
  return (
    <Dialog open={open} onClose={onStay}>
      <DialogBackdrop className="backdrop" />
      <DialogPanel>
        <DialogTitle>Leave without saving?</DialogTitle>
        <Description>The text you wrote since 14:05 will be lost.</Description>
        <button type="button" onClick={onStay}>Stay on the page</button>
        <button type="button" onClick={onLeave}>Leave</button>
      </DialogPanel>
    </Dialog>
  )
}
```

## Why

- `DialogTitle` sets `aria-labelledby`. Without it a screen reader says "dialog" and starts reading somewhere.
- `Description` is read together with the name, so the question is complete in one go.
- The first version offered only to stay. A question needs both answers.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `ui/dialog-title`.
- [ ] `onClose` runs on Escape and on a click outside, and both mean the safe answer.
- [ ] Styles for the states use `data-open`, `data-focus` and `data-disabled`.
- [ ] After closing, the focus is where it was.
