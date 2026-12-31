# Worked example: a menu and a dialog from the registry

The task: "Add a button with three dots and a dialog to rename a file."

## Bad

```tsx
import { MoreHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'

export function FileActions() {
  return (
    <>
      <Button size="icon"><MoreHorizontal /></Button>
      <Dialog>
        <DialogContent>
          <Input placeholder="New name" />
        </DialogContent>
      </Dialog>
    </>
  )
}
```

The audit reports `ui/dialog-title`, `ui/icon-button-label`. A person or the agent checks `design/own-direction`.

## Good

```tsx
import { MoreHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export function FileActions({ name }: { name: string }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="icon" aria-label={`Rename ${name}`}><MoreHorizontal aria-hidden="true" /></Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Rename {name}</DialogTitle>
        <DialogDescription>Links to the file keep working.</DialogDescription>
        <Label htmlFor="new-name">New name</Label>
        <Input id="new-name" defaultValue={name} />
        <Button type="submit">Rename</Button>
      </DialogContent>
    </Dialog>
  )
}
```

## Why

- A button with only an icon has no name until you give it one.
- Radix takes the name of the dialog from `DialogTitle`. Without it the dialog is announced as "dialog" and the console warns.
- Without `DialogTrigger` nothing opens the dialog, and the focus has nowhere to go back to.
- The copied code is yours. Colours, radius and type come from the project's theme, not from the grey everybody has.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `ui/icon-button-label` and no `ui/dialog-title`.
- [ ] `npx shadcn diff` shows only the changes you made on purpose.
- [ ] The focus returns to the button after closing.
- [ ] `npx github:dawidolko/frontend-skills review` does not say that the look is the stock one.
