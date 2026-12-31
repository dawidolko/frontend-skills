# Worked example: a date field that knows the calendar of the person

The task: "Ask for the day of the visit with React Aria Components."

## Bad

```tsx
import { Button, DateInput, DateSegment, DatePicker, Group } from 'react-aria-components'

export const VisitDay = () => (
  <DatePicker>
    <Group>
      <DateInput>{(segment) => <DateSegment segment={segment} />}</DateInput>
      <Button>▼</Button>
    </Group>
  </DatePicker>
)
```

The audit reports `ui/field-label-part`.

## Good

```tsx
import { Button, DateInput, DateSegment, DatePicker, FieldError, Group, Label, Text } from 'react-aria-components'

export const VisitDay = () => (
  <DatePicker name="day" isRequired>
    <Label>Day of the visit</Label>
    <Group>
      <DateInput>{(segment) => <DateSegment segment={segment} />}</DateInput>
      <Button><span aria-hidden="true">▼</span></Button>
    </Group>
    <Text slot="description">We are open Monday to Friday.</Text>
    <FieldError />
  </DatePicker>
)
```

## Why

- `Label` names the whole group and each part of the date: "Day of the visit, month".
- The button gets its name from React Aria in the language of the person. The arrow only decorates.
- `FieldError` shows the message of the check and connects it with the field.
- The order of day and month follows the locale. Nobody has to guess what 03/04 means.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `ui/field-label-part`.
- [ ] Type the date with the keyboard only; the arrows change one part.
- [ ] With `I18nProvider locale="pl-PL"` the order and the names of the months are Polish.
- [ ] The styles use `data-focus-visible`, `data-invalid` and `data-pressed`.
