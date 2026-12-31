# Headless UI reference

Depth for `fe-headless-ui`. Checked 2026-12-31 with @headlessui/react 2.2 and @headlessui/vue 1.7.

## Dialog [ui/dialog-title]

```tsx
<Dialog open={open} onClose={() => setOpen(false)} className="relative z-50">
  <DialogBackdrop transition className="fixed inset-0 bg-black/40 duration-200 data-closed:opacity-0" />
  <div className="fixed inset-0 grid place-items-center overflow-y-auto p-4">
    <DialogPanel transition className="w-full max-w-md rounded-lg bg-surface p-6 duration-200 data-closed:opacity-0">
      <DialogTitle className="text-lg font-semibold">Cancel the visit?</DialogTitle>
      <Description>Tuesday 12 January, 9:40. The place goes to another person.</Description>
      <Button autoFocus onClick={() => setOpen(false)}>Keep the visit</Button>
      <Button onClick={cancel}>Cancel the visit</Button>
    </DialogPanel>
  </div>
</Dialog>
```

`onClose={() => {}}` locks a person in. When a form has unsaved text, ask inside the panel instead.

## Positioning

`anchor="bottom end"` places the popup, flips it at the edge and renders it in a portal. The size comes from variables:

```tsx
<ListboxOptions anchor="bottom start" className="w-(--button-width) [--anchor-gap:4px] [--anchor-max-height:18rem]">
```

An element inside a portal no longer inherits from its old parent: a font size or a theme class set there is lost, so set it on the root.

## Combobox

```tsx
<Combobox value={city} onChange={setCity} onClose={() => setQuery('')}>
  <ComboboxInput aria-label="City" displayValue={(c) => c?.name ?? ''} onChange={(e) => setQuery(e.target.value)} />
  <ComboboxOptions anchor="bottom start">
    {found.map((c) => <ComboboxOption key={c.id} value={c}>{c.name}</ComboboxOption>)}
  </ComboboxOptions>
</Combobox>
```

`value` starts as `null`, not `undefined`. Objects are compared by reference; with data that is fetched again pass `by="id"`. An empty result needs a sentence outside the options, in a live region.

## Fields

```tsx
<Field>
  <Label>Phone</Label>
  <Description>We call only when the time changes.</Description>
  <Input type="tel" name="phone" autoComplete="tel" />
</Field>
```

`Field disabled` disables the control and marks the label too.

## From version 1

| Version 1 | Version 2 |
| --- | --- |
| `Dialog.Panel`, `Menu.Items` | `DialogPanel`, `MenuItems` (the dotted names still work) |
| `active`, `selected` in render props | `focus`, `selected` and the data attributes |
| `Transition` around every popup | `transition` on the part |
| your own Floating UI | `anchor` |
| `nullable` on Combobox | removed, always possible |

## Sources

- Headless UI, Dialog: https://headlessui.com/react/dialog
- Headless UI, Combobox: https://headlessui.com/react/combobox
- Headless UI, Menu: https://headlessui.com/react/menu
- Headless UI, Listbox: https://headlessui.com/react/listbox
- Headless UI for Vue, Dialog: https://headlessui.com/v1/vue/dialog
