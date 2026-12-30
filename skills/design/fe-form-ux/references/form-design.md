# Form design reference

Depth for `fe-form-ux`; markup and attributes are in `fe-forms`, accessibility in `fe-a11y-forms`.

## Which control

| Answer | Control | Note |
| --- | --- | --- |
| Yes or no, takes effect on submit | checkbox | word it as a statement |
| On or off, takes effect at once | switch (`role="switch"`) | never inside a form with a submit button |
| One of 2 to 6 | radio buttons | all choices visible |
| One of 7 to about 20 | `<select>` | sorted, first option empty |
| One of many | combobox | see `fe-a11y-combobox` |
| Several of a few | checkboxes | with "Select all that apply" |
| A date people know by heart | three text fields | birthday, card expiry |
| A date near today | date field with a calendar | also typed |
| A number that is counted | text field with `inputmode="numeric"` | steppers only for 0 to about 10 |
| A code | one text field, `autocomplete="one-time-code"` | not six boxes that break paste |
| A price range | two number fields | a slider only on top of them [a11y/drag-alternative] |

## Layout

- One column. Two fields share a row only when they are one answer: day, month, year; postcode and town.
- The label stays visible above the field. A placeholder disappears when typing starts, so it can never be the label.
- A hint stands between label and field and is connected with `aria-describedby`.
- The button stands at the start edge under the last field, so that it is found with a magnifier.
- Touch targets are 44 pixels high; WCAG 2.2 AA asks for 24.

## Validation timing [ux/validation-timing]

| Moment | Do |
| --- | --- |
| Typing, first time | nothing, or neutral help: "8 of 12 characters" |
| Leaving a field with content | check the format; say nothing about empty fields |
| Typing in a field with an error | check at each key, so that the error goes away at once |
| Submit | check everything, show all errors, move focus |
| Answer of the server | the same places and the same words |

```js
form.addEventListener('submit', (event) => {
  const wrong = [...form.elements].filter((field) => field.willValidate && !field.validity.valid)
  if (!wrong.length) return
  event.preventDefault()
  wrong.forEach(showError)
  fillSummary(wrong)
  summary.focus()
})
form.addEventListener('focusout', (event) => {
  if (event.target.value && event.target.willValidate) showError(event.target)
})
form.addEventListener('input', (event) => {
  if (event.target.getAttribute('aria-invalid') === 'true') showError(event.target)
})
```

`showError` writes the text into the element named by `aria-describedby` and sets or removes `aria-invalid`. Put `novalidate` on the form with the script, so that the browser's own messages stay as the fallback without it. `:user-invalid` gives the same timing in CSS (Baseline Widely available).

## Error summary [a11y/form-errors]

```html
<div id="summary" role="alert" tabindex="-1" aria-labelledby="summary-title">
  <h2 id="summary-title">There are 2 mistakes</h2>
  <ul>
    <li><a href="#email">Enter an email address with an @, for example ola@example.com</a></li>
    <li><a href="#terms">Accept the terms to order</a></li>
  </ul>
</div>
```

Use the same words in the summary and at the field. Put "Error: " at the front of the page title.

## Long forms

- One page per question or topic; a page is short when it fits on a phone without scrolling.
- Say what is needed before the start: "You need your tax number. It takes about 5 minutes", but only with a time you measured.
- "Step 2 of 4" helps when the number is stable. When answers change the route, name the sections instead.
- Each step is an address. Going back never deletes the answers of later steps without a word.
- End with the answers and "Change" links [ux/review-before-submit].

## Never lose input [ux/keep-input]

| Danger | Protection |
| --- | --- |
| Error on the server | return the values with the errors |
| Reload, crash, back | draft in `sessionStorage`, removed after success |
| Session ended | keep the values, sign in in a dialog or a new tab, send again |
| Closing the tab | `beforeunload` only while something is unsaved |
| Double click | the server takes the same idempotency key once |

Never put passwords, card numbers or health data into browser storage.

## People differ

- Names: one field "Full name". Allow one letter, spaces, hyphens, apostrophes and every alphabet. Never "correct" capitals.
- Addresses: ask for the country first; postcodes have letters, and some countries have none.
- Phone: one field, `type="tel"`, accept `+48 600 100 200` and `600-100-200`.
- Sex and title: ask only when the law or the service needs it; allow "prefer not to say".
- Email: check for an `@` with text on both sides and send a message; stricter patterns reject real addresses.

## Sources

- GOV.UK Design System, Validation: https://design-system.service.gov.uk/patterns/validation/
- GOV.UK Design System, Question pages: https://design-system.service.gov.uk/patterns/question-pages/
- GOV.UK Design System, Error summary: https://design-system.service.gov.uk/components/error-summary/
- W3C WAI, Forms tutorial, Multi-page forms: https://www.w3.org/WAI/tutorials/forms/multi-page/
- W3C, Personal names around the world: https://www.w3.org/International/questions/qa-personal-names
- MDN, Client-side form validation: https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation
- WCAG 2.2, Understanding SC 2.5.8 Target Size (Minimum): https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
