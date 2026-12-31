# Ark UI reference

Depth for `fe-ark-ui`. Checked 2026-12-31 with Ark UI 5.40 (React 18 or newer, Vue 3.5 or newer).

## Structure [ui/keep-part-structure]

```tsx
import { Dialog } from '@ark-ui/react/dialog'
import { Portal } from '@ark-ui/react/portal'

<Dialog.Root lazyMount unmountOnExit>
  <Dialog.Trigger>Rename</Dialog.Trigger>
  <Portal>
    <Dialog.Backdrop />
    <Dialog.Positioner>
      <Dialog.Content>
        <Dialog.Title>Rename the folder</Dialog.Title>
        <Dialog.Description>Links to it keep working.</Dialog.Description>
        <Dialog.CloseTrigger>Cancel</Dialog.CloseTrigger>
      </Dialog.Content>
    </Dialog.Positioner>
  </Portal>
</Dialog.Root>
```

The `Positioner` places the content. Without it a popover stands where it was written, not beside its trigger.

## Styling

| Aim | Selector |
| --- | --- |
| One part | `[data-scope='select'][data-part='trigger']` |
| Its state | `[data-part='trigger'][data-state='open']` |
| The item under the pointer or arrow | `[data-part='item'][data-highlighted]` |
| The chosen item | `[data-part='item'][data-state='checked']` |
| A failed field | `[data-invalid]` |

Give `data-highlighted` a look of its own: it is the focus of the list, and `:hover` does not follow the arrow keys.

## Layers [ui/portal-stacking]

```css
[data-scope='dialog'][data-part='content'],
[data-scope='menu'][data-part='content'],
[data-scope='select'][data-part='content'] {
  z-index: calc(var(--layer-overlay) + var(--layer-index, 0));
}
[data-scope='dialog'][data-part='positioner'] { z-index: var(--z-index, 1000); }
[data-scope='dialog'][data-part='backdrop'] { z-index: calc(var(--z-index, 1000) - 1); }
```

`--layer-index` counts the open layers from zero. With one shared base a select inside a dialog lies above it, and a dialog opened from a menu lies above the menu.

## Lists

```tsx
import { createListCollection, Select } from '@ark-ui/react/select'

const countries = createListCollection({ items: [{ label: 'Poland', value: 'pl' }, { label: 'Czechia', value: 'cz' }] })

<Select.Root collection={countries} value={value} onValueChange={(details) => setValue(details.value)}>
```

- `value` is an array also for a single choice.
- Create a fixed collection outside the component; one that depends on data goes into `useMemo`.
- `Select.HiddenSelect` puts the value into a form.

## Control from outside

```tsx
const dialog = useDialog({ role: 'alertdialog' })

<button type="button" onClick={() => dialog.setOpen(true)}>Delete</button>
<Dialog.RootProvider value={dialog}>…</Dialog.RootProvider>
```

`RootProvider` replaces `Root`; using both gives two dialogs with their own state.

## By framework

| | React, Solid | Vue | Svelte |
| --- | --- | --- | --- |
| Own element | `asChild` | `as-child` | a snippet `asChild` with props |
| State | `open`, `onOpenChange` | `v-model:open` | `bind:open` |
| Two components on one element | `ids` prop | `ids` prop | `ids` prop |

## Sources

- Ark UI, Styling: https://ark-ui.com/docs/guides/styling
- Ark UI, Composition: https://ark-ui.com/docs/guides/composition
- Ark UI, Dialog: https://ark-ui.com/docs/components/dialog
- Ark UI, Select: https://ark-ui.com/docs/components/select
- WAI-ARIA Authoring Practices, Dialog: https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/
