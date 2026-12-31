# Worked example: a question before deleting

The task: "Ask before a project is deleted."

## Bad

```jsx
export function DeleteProject({ open, onClose, onDelete }) {
  if (!open) return null
  return (
    <div className="overlay">
      <div role="dialog" className="box">
        <h2>Delete the project?</h2>
        <button type="button" onClick={onDelete}>Yes</button>
        <button type="button" onClick={onClose}>No</button>
      </div>
    </div>
  )
}
```

The audit reports `a11y/dialog-name`, `a11y/dialog-native`. A person or the agent checks `a11y/dialog-focus`.

## Good

```jsx
import { useEffect, useRef } from 'react'

export function DeleteProject({ open, name, onClose, onDelete }) {
  const ref = useRef(null)
  useEffect(() => {
    if (open) ref.current?.showModal()
    else ref.current?.close()
  }, [open])
  return (
    <dialog ref={ref} aria-labelledby="delete-title" onClose={onClose}>
      <h2 id="delete-title">Delete {name}?</h2>
      <p>Its 14 files go too. You cannot undo this.</p>
      <button type="button" onClick={onClose}>Keep the project</button>
      <button type="button" onClick={onDelete}>Delete the project</button>
    </dialog>
  )
}
```

## Why

- `showModal()` moves the focus in, keeps it there, closes on Escape, gives the focus back and makes the page behind inert. The `div` did none of that.
- `aria-labelledby` lets the dialog announce its own heading.
- "Yes" and "No" need the question to make sense. The new names work alone, and the first button is the safe one.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `a11y/dialog-name` and no `a11y/dialog-native`.
- [ ] Open it with the keyboard: the focus is inside, and Tab does not leave it.
- [ ] Escape closes it, and the focus is back on the button that opened it.
- [ ] The text says what will be lost, by name or number.
