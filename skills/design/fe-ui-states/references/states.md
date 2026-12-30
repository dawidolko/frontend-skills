# States reference

Depth for `fe-ui-states`. Rule ids in brackets: `frontend-skills explain <id>`.

## The states of one list

| State | The person asks | Show | Not |
| --- | --- | --- | --- |
| First load | Is it working? | skeleton rows after about 300 ms | a spinner in the middle of a white page |
| Ready | What is new, what do I do? | the data, the main action | |
| Nothing created yet | What is this for? | one sentence, one button, perhaps an example | "No data" |
| Nothing matches | What hides it? | the filters in use, "Clear filters" | the first-use text |
| Partly loaded | What is missing? | the data, and an error in the part that failed | an error page |
| Refresh | Is it current? | old data, a quiet sign, the time | the skeleton again |
| Failed | Is my work safe? | what failed, what was kept, "Try again" | a code |
| Offline | What can I still do? | a bar, saved data, what waits to be sent | endless loading |
| No permission | Whom do I ask? | what is needed and who grants it | an empty list |
| Very many | How do I find one? | search, pages, a count | an endless list |

## Loading [ux/loading-state]

| Wait | Show |
| --- | --- |
| under 0.3 s | nothing; a flash is worse than a short pause |
| 0.3 to 2 s | skeleton or a quiet sign on the button that was pressed |
| 2 to 10 s | plus words: "Loading 2,400 orders" |
| more than 10 s | real progress with a `<progress>`, a way to leave and come back, or a message when it is done |

These limits are working values, not a standard; measure your own requests.

```css
.skeleton { background: var(--border); border-radius: 0.25rem; min-block-size: 1lh; }
@media (prefers-reduced-motion: no-preference) {
  .skeleton { animation: pulse 1.6s ease-in-out infinite alternate; }
}
@keyframes pulse { to { opacity: 0.5; } }
```

- The skeleton has the size of the content, or the page jumps when the data comes.
- Hide the shapes from screen readers with `aria-hidden="true"`, set `aria-busy="true"` on the region and say it once in a `role="status"`.
- The pressed button keeps its width and its focus: "Saving…" with `aria-disabled="true"`, not `disabled`, which drops the focus.

## Errors [ux/error-recovery]

| Cause | Text | Action |
| --- | --- | --- |
| No network | "You are offline. We will send the form when the connection is back." | keep, retry alone |
| Timeout, 5xx | "We could not load your orders. Nothing was lost." | Try again |
| 401 | "You were signed out. Sign in and you return here." | Sign in, keep the input |
| 403 | "Only people of the finance team can see this page." | Ask for access |
| 404 | "This order does not exist any more." | All orders, search |
| 409 | "Anna changed this text two minutes ago." | Compare, keep mine, take hers |
| 422 | errors at the fields | Correct them |
| 429 | "Too many attempts. Try again in 2 minutes." | wait, with the time |

Retry by itself only what can be repeated safely (reading, or writing with an idempotency key), two or three times with growing pauses.

## Success [ux/success-feedback]

- The row, the button or the counter that changed shows it. A new item appears where people expect it, with focus or a short highlight.
- After a finished task show a page with a reference and the next step.
- A toast stays long enough to be read twice, pauses on hover and focus, and never holds the only way to do something (see `fe-a11y-carousel-toast`).

## Destructive actions [ux/confirm-destructive]

| Can it be undone? | Do |
| --- | --- |
| Yes, cheaply | do it at once, offer "Undo" for ten seconds or more, and a trash |
| Yes, by support | ask, and say so |
| No | ask in a `<dialog>` with the name of the object; for whole projects let them type the name |

```js
async function removeOrder(order) {
  hide(order)
  const undone = await toast(`Order ${order.id} deleted`, { action: 'Undo', timeout: 10_000 })
  if (undone) return show(order)
  const res = await fetch(`/orders/${order.id}`, { method: 'DELETE' })
  if (!res.ok) {
    show(order)
    announce(`Order ${order.id} could not be deleted and is back in the list.`)
  }
}
```

If the page closes before the timeout, the server must decide; the safer form deletes on the server at once and restores on undo.

## Optimistic updates

Good for things that nearly always work and are small: a like, a tick, an order of rows. Keep the old value, show the new one, put the old one back with a message when the request fails. Not for payments, sending messages to others, or anything with a check that only the server can do.

## Sources

- Carbon Design System, Empty states: https://carbondesignsystem.com/patterns/empty-states-pattern/
- Carbon Design System, Loading: https://carbondesignsystem.com/patterns/loading-pattern/
- GOV.UK Design System, Confirmation pages: https://design-system.service.gov.uk/patterns/confirmation-pages/
- WCAG 2.2, Understanding SC 4.1.3 Status Messages: https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
- WCAG 2.2, Understanding SC 3.3.4 Error Prevention: https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html
- MDN, aria-busy: https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-busy
