# Worked example: a greeting that follows its prop

The task: "Show the name and the unread messages."

## Bad

```tsx
import { createSignal } from 'solid-js'

export function Hello({ name, messages }) {
  const [open, setOpen] = createSignal(false)
  return (
    <section className="hello">
      <h2>Hello {name}</h2>
      <button type="button" onClick={() => setOpen(!open())}>Messages</button>
      {open() && messages.map((m) => <p>{m.title}</p>)}
    </section>
  )
}
```

The audit reports `solid/no-destructured-props`, `solid/native-attributes`.

## Good

```tsx
import { For, Show, createSignal } from 'solid-js'

export function Hello(props) {
  const [open, setOpen] = createSignal(false)
  return (
    <section class="hello">
      <h2>Hello {props.name}</h2>
      <button type="button" aria-expanded={open()} onClick={() => setOpen(!open())}>Messages</button>
      <Show when={open()}>
        <For each={props.messages} fallback={<p>No new messages.</p>}>{(m) => <p>{m.title}</p>}</For>
      </Show>
    </section>
  )
}
```

## Why

- A component of Solid runs once. Taking `name` out of the props reads it once, so a new name never arrives.
- `map` makes all rows again when one message comes. `For` keeps the rows it has.
- Solid uses the names of HTML: `class`, not `className`.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no finding under `solid/`.
- [ ] Change a prop from the parent: the text on the page follows.
- [ ] The rules know which version of Solid is in `package.json`; for a move to version 2 read the table in the skill.
- [ ] No signal is read outside JSX, a memo or an effect.
