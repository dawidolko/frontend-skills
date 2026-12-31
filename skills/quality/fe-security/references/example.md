# Worked example: a comment from a stranger

The task: "Show comments with links, and talk to the payment frame."

## Bad

```js
export function show(comment) {
  document.querySelector('#comments').innerHTML += `<p>${comment.text}</p>`
}
window.addEventListener('message', (event) => {
  if (event.data.paid) location.href = event.data.next
})
export const pay = (frame, order) => frame.contentWindow.postMessage(order, '*')
```

The audit reports `security/postmessage-origin`.

## Good

```js
const BANK = 'https://pay.example.com'

export function show(comment) {
  const p = document.createElement('p')
  p.textContent = comment.text
  document.querySelector('#comments').append(p)
}
window.addEventListener('message', (event) => {
  if (event.origin !== BANK || event.data?.paid !== true) return
  location.assign('/thank-you')
})
export const pay = (frame, order) => frame.contentWindow.postMessage(order, BANK)
```

## Why

- A comment such as `<img src=x onerror=…>` runs in the browser of every reader, with their session.
- Any page can send a message. Without a look at `origin` everybody can say "paid", and choose the next address.
- `'*'` gives the order to whatever is in the frame at that moment.
- "Paid" in the browser is only for the picture. The server asks the bank itself.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no finding under `security/`.
- [ ] Write `<b onclick=alert(1)>x</b>` into every field: it is shown as text everywhere.
- [ ] Text that may hold HTML goes through a sanitizer with a list of allowed tags.
- [ ] The answers of the server carry a `Content-Security-Policy` without `unsafe-inline` for scripts.
- [ ] No key is in the built files; search `dist` for its first signs.
