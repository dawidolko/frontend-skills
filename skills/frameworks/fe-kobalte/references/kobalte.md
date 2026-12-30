# Kobalte reference

Depth for `fe-kobalte`. Checked 2026-12-30 with `@kobalte/core` 2.2, whose peer dependencies are `solid-js` 2 and `@solidjs/web` 2.

## Versions

| Project | Package |
| --- | --- |
| Solid 2 | `@kobalte/core@^2` |
| Solid 1 | `@kobalte/core@^0.13` |

Upgrade Solid and Kobalte in the same step.

## Structure

```tsx
import { Dialog } from '@kobalte/core/dialog'

<Dialog open={open()} onOpenChange={setOpen}>
  <Dialog.Trigger class="button">Rename</Dialog.Trigger>
  <Dialog.Portal>
    <Dialog.Overlay class="overlay" />
    <Dialog.Content class="dialog">
      <Dialog.Title>Rename the folder</Dialog.Title>
      <Dialog.Description>Links to it keep working.</Dialog.Description>
      <Dialog.CloseButton class="button quiet">Cancel</Dialog.CloseButton>
    </Dialog.Content>
  </Dialog.Portal>
</Dialog>
```

## Polymorphic parts

```tsx
<Dialog.Trigger as={IconButton} label="Rename" />
<Dialog.Trigger as="a" href="/rename">Rename</Dialog.Trigger>
```

The component behind `as` takes the props and spreads them on one element. For a link that looks like a button use a plain `<a>` with the class.

## Wrappers [solid/no-destructured-props]

```tsx
import { omit } from 'solid-js'

export function Content(props) {
  const rest = omit(props, 'class', 'children')
  return (
    <Dialog.Portal>
      <Dialog.Overlay class="overlay" />
      <Dialog.Content class={`dialog ${props.class ?? ''}`} {...rest}>{props.children}</Dialog.Content>
    </Dialog.Portal>
  )
}
```

Solid 1: `const [own, rest] = splitProps(props, ['class', 'children'])`.

## Form controls

```tsx
<TextField validationState={error() ? 'invalid' : 'valid'} name="email">
  <TextField.Label>Email</TextField.Label>
  <TextField.Input type="email" autocomplete="email" />
  <TextField.Description>We send the receipt there.</TextField.Description>
  <TextField.ErrorMessage>{error()}</TextField.ErrorMessage>
</TextField>
```

Label, description and error are connected by the component. Controls without a native field have a hidden one (`Select.HiddenSelect`) for real form submission.

## Select

```tsx
<Select
  options={sizes}
  optionValue="id"
  optionTextValue="name"
  value={size()}
  onChange={setSize}
  itemComponent={(props) => (
    <Select.Item item={props.item}>
      <Select.ItemLabel>{props.item.rawValue.name}</Select.ItemLabel>
    </Select.Item>
  )}
>…</Select>
```

`optionTextValue` feeds typing ahead; set it whenever the options are objects.

## Animations

```css
.dialog { animation: leave 120ms ease-in; }
.dialog[data-expanded] { animation: enter 160ms ease-out; }
@media (prefers-reduced-motion: reduce) { .dialog, .dialog[data-expanded] { animation: none; } }
```

## Sources

- Kobalte, Polymorphism: https://kobalte.dev/docs/core/overview/polymorphism
- Kobalte, Styling: https://kobalte.dev/docs/core/overview/styling
- Kobalte, Animation: https://kobalte.dev/docs/core/overview/animation
- Solid, Components and JSX: https://docs.solidjs.com/concepts/components-and-jsx
- ARIA APG, Dialog: https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/
