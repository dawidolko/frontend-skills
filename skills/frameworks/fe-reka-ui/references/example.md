# Worked example: a dialog in Vue

The task: "Open the size table from a link in the text, with Reka UI."

## Bad

```vue
<script setup>
import { DialogContent, DialogRoot, DialogTrigger } from 'reka-ui'
</script>

<template>
  <DialogRoot>
    <DialogTrigger as-child>
      <span>Sizes</span>
      <span>in cm</span>
    </DialogTrigger>
    <DialogContent>
      <p>M: 96 to 101 cm</p>
    </DialogContent>
  </DialogRoot>
</template>
```

The audit reports `ui/dialog-title`.

## Good

```vue
<script setup>
import { DialogClose, DialogContent, DialogDescription, DialogOverlay, DialogPortal, DialogRoot, DialogTitle, DialogTrigger } from 'reka-ui'
</script>

<template>
  <DialogRoot>
    <DialogTrigger>Sizes in cm</DialogTrigger>
    <DialogPortal>
      <DialogOverlay class="overlay" />
      <DialogContent class="sheet">
        <DialogTitle>Sizes in cm</DialogTitle>
        <DialogDescription>Measured around the chest.</DialogDescription>
        <p>M: 96 to 101 cm</p>
        <DialogClose>Close</DialogClose>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>
```

## Why

- `as-child` hands the behaviour to exactly one element, and that element has to be a button to work with the keyboard.
- `DialogTitle` gives the dialog its name. Reka warns in the console when it is missing.
- `DialogPortal` puts the dialog at the end of the page, so no parent cuts it off.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `ui/dialog-title` and no `ui/as-child-single`.
- [ ] The console shows no warning when the dialog opens.
- [ ] Escape and the close button return the focus to the trigger.
- [ ] The styles use `data-state="open"` and `data-state="closed"`.
