# React Aria Components reference

Depth for `fe-react-aria`. Checked 2026-12-31 with react-aria-components 1.23.

## A field once [ui/field-label-part]

```tsx
import { FieldError, Input, Label, Text, TextField, type TextFieldProps } from 'react-aria-components'

type Props = TextFieldProps & { label: string; description?: string }

export function Field({ label, description, ...props }: Props) {
  return (
    <TextField {...props}>
      <Label>{label}</Label>
      <Input />
      {description && <Text slot="description">{description}</Text>}
      <FieldError />
    </TextField>
  )
}
```

With `label` as a required prop nobody can forget it. `FieldError` stays empty until the field is invalid.

## States

```css
.react-aria-Button[data-hovered] { background: var(--accent-hover); }
.react-aria-Button[data-pressed] { translate: 0 1px; }
.react-aria-Button[data-focus-visible] { outline: 2px solid var(--focus); outline-offset: 2px; }
```

`data-hovered` is not set by a tap, so nothing stays "hovered" on a phone. In Tailwind write `data-[selected]:…`, or add the plugin of the project and write `selected:…`.

## Collections

```tsx
<ListBox aria-label="Doctors" items={doctors} selectionMode="single">
  {(doctor) => (
    <ListBoxItem textValue={doctor.name}>
      <Photo doctor={doctor} /> {doctor.name}
    </ListBoxItem>
  )}
</ListBox>
```

- The key of an item is its `id`. Data with another key: `<ListBoxItem id={doctor.slug}>`.
- Items are cached by object. A value from outside, such as the current page, goes into `dependencies`.
- `selectedKeys` is a `Set`, or the string `'all'`: check for it before you count.
- Long lists: wrap in `Virtualizer` with a layout.

## Forms

```tsx
<Form validationErrors={errors} onSubmit={save}>
  <Field name="email" label="Email" type="email" isRequired />
  <Button type="submit">Send the invitation</Button>
</Form>
```

`errors` is `{ email: 'This address already has an account.' }`. The message goes away when the person edits that field.

## Dates

`parseDate('2027-01-12')` from `@internationalized/date` gives a day without a time zone. `new Date('2027-01-12')` is midnight UTC, which is the day before in New York.

## Component, context or hook

| Need | Take |
| --- | --- |
| Other look | the component and CSS |
| Another element or router link | the `render` prop or `RouterProvider` |
| Shared props for parts inside your component | the contexts (`ButtonContext`, `useContextProps`) |
| Behaviour the component does not have | the hook (`useSelect`, `usePress`) |

## Sources

- React Aria, Styling: https://react-aria.adobe.com/styling
- React Aria, Collections: https://react-aria.adobe.com/collections
- React Aria, Forms: https://react-aria.adobe.com/forms
- React Aria, Customization: https://react-aria.adobe.com/customization
- React Aria, Quality: https://react-aria.adobe.com/quality
