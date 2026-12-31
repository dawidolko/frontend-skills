# Worked example: a button whose colour comes from a prop

The task: "Make a badge in three colours, and an icon button."

## Bad

```tsx
export const Badge = ({ colour, text }: { colour: string; text: string }) => (
  <span className={`bg-${colour}-100 text-${colour}-800 px-2 p-3 text-[13px]`}>{text}</span>
)
export const Close = () => (
  <button type="button" className="focus:outline-none">
    <svg aria-hidden="true" />
  </button>
)
```

The audit reports `a11y/control-name`, `a11y/focus-visible`, `tailwind/no-dynamic-class`.

## Good

```tsx
const LOOK = {
  ok: 'bg-green-100 text-green-900',
  wait: 'bg-amber-100 text-amber-900',
  bad: 'bg-red-100 text-red-900'
}
export const Badge = ({ state, text }: { state: keyof typeof LOOK; text: string }) => (
  <span className={`${LOOK[state]} px-2 py-1 text-sm`}>{text}</span>
)
export const Close = () => (
  <button type="button" className="focus-visible:outline-2 focus-visible:outline-offset-2">
    <span className="sr-only">Close</span>
    <svg aria-hidden="true" />
  </button>
)
```

## Why

- Tailwind reads the source as text. It never sees `bg-red-100` in `bg-${colour}-100`, so the class is not in the CSS.
- `px-2 p-3` say two things about one side. Which one wins depends on the order in the stylesheet, not in your string.
- `text-[13px]` is a size of its own. `text-sm` is a step of the scale that others use too.
- The names `ok`, `wait` and `bad` say what the badge means. A colour can change later.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no finding under `tailwind/`.
- [ ] Every class name stands complete in the source, also those chosen by a condition.
- [ ] A value in square brackets that is used twice belongs in `@theme`.
- [ ] Tab to each control: the focus is easy to see.
