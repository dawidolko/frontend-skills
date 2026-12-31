# Worked example: a list of messages in every state

The task: "Show the messages of a customer." Only the case with data was built.

## Bad

```jsx
export function Messages({ messages, remove }) {
  return (
    <ul>
      {messages?.map((m) => (
        <li key={m.id}>
          {m.text}
          <button type="button" onClick={() => confirm('Are you sure?') && remove(m.id)}>Delete</button>
        </li>
      ))}
    </ul>
  )
}
```

The audit reports `js/no-native-dialogs`. A person or the agent checks `ux/loading-state`, `ux/empty-state`, `ux/error-recovery`, `ux/success-feedback`, `ux/confirm-destructive`.

## Good

```jsx
export function Messages({ messages, failed, retry, remove, undo, removed }) {
  if (failed) return <p role="alert">Your messages did not load. They are safe. <button type="button" onClick={retry}>Load again</button></p>
  if (!messages) return <p role="status">Loading your messages</p>
  if (messages.length === 0) return <p>No messages yet. We answer here when you write to us from an order.</p>
  return (
    <>
      <ul>
        {messages.map((m) => (
          <li key={m.id}>
            {m.text}
            <button type="button" onClick={() => remove(m.id)}>Delete the message from {m.date}</button>
          </li>
        ))}
      </ul>
      <p role="status">{removed && <>Deleted. <button type="button" onClick={undo}>Bring it back</button></>}</p>
    </>
  )
}
```

## Why

- Loading, failed and empty looked the same: a blank page. A person waits for something that will not come.
- An error says what happened, what is not lost and what to do now.
- "Are you sure?" is answered with yes without reading. Undo helps also the one who clicked by mistake.
- The empty state says how the first message will come here.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `js/no-native-dialogs`.
- [ ] Seen with a slow network, with the network off, with no data, with one item and with two hundred.
- [ ] Nothing jumps when the data arrives.
- [ ] What cannot be undone is confirmed with the name of the thing that will be lost.
