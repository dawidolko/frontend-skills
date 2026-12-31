# Worked example: a message that somebody can read in time

The task: "Say that the file was deleted and let people undo it."

## Bad

```js
export function deleted(name) {
  const toast = document.createElement('div')
  toast.className = 'toast'
  toast.innerHTML = `${name} deleted <a onclick="undo()">Undo</a>`
  document.body.append(toast)
  setTimeout(() => toast.remove(), 2000)
}
```

The audit reports `security/raw-html-sink`. A person or the agent checks `a11y/toast-timing`, `a11y/status-message-live`.

## Good

```js
export function deleted(name, undo) {
  const toast = document.querySelector('#messages')
  const text = document.createElement('p')
  text.textContent = `${name} is deleted.`
  const button = document.createElement('button')
  button.type = 'button'
  button.textContent = `Undo, restore ${name}`
  button.addEventListener('click', undo, { once: true })
  toast.replaceChildren(text, button)
}
```

## Why

- `#messages` is in the page from the start with `role="status"`, so a new text in it is announced. An element that arrives together with its text often is not.
- Two seconds are not enough to read, decide and reach the button. The message stays until the next one or until it is closed.
- The name of a file is foreign text. `textContent` shows it, `innerHTML` runs it.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `security/raw-html-sink`.
- [ ] With a screen reader on, the message is read without moving the focus.
- [ ] The same action is also possible somewhere that does not disappear, for example in a trash folder.
- [ ] Anything that moves by itself for more than five seconds has a pause button.
