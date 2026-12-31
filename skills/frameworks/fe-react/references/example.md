# Worked example: a list that keeps what was typed

The task: "Show the tasks of today; each can get a note, and the header counts the open ones."

## Bad

```jsx
import { useEffect, useState } from 'react'

export function Tasks({ tasks }) {
  const [open, setOpen] = useState(0)
  useEffect(() => {
    setOpen(tasks.filter((t) => !t.done).length)
  }, [tasks])
  const Row = ({ task }) => <li>{task.name} <input aria-label={`Note for ${task.name}`} /></li>
  return (
    <>
      <h2>{open} open</h2>
      <ul>{tasks.map((task, i) => <Row key={i} task={task} />)}</ul>
    </>
  )
}
```

The audit reports `react/no-array-index-key`. A person or the agent checks `react/no-nested-component`, `react/no-derived-state-effect`.

## Good

```jsx
function Row({ task }) {
  return <li>{task.name} <input aria-label={`Note for ${task.name}`} /></li>
}

export function Tasks({ tasks }) {
  const open = tasks.filter((t) => !t.done).length
  return (
    <>
      <h2>{open} open</h2>
      <ul>{tasks.map((task) => <Row key={task.id} task={task} />)}</ul>
    </>
  )
}
```

## Why

- `Row` was made anew in every render. React sees another component each time, throws the old rows away, and the note with them.
- With the index as key the note stays in its place when a task above it goes away, so it belongs to the wrong task.
- The number follows from `tasks`. As a state with an effect it is wrong for one render and can be forgotten in the next change.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no finding under `react/`.
- [ ] Type a note, delete the task above it: the note is still with its task.
- [ ] Each `useEffect` talks to something outside React; everything else is calculated or done in the event.
- [ ] The component renders once per change in the profiler of React.
