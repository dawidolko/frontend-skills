# Worked example: one field with a hint and an error

The task: "Ask for the e-mail address and say when it is wrong."

## Bad

```html
<form action="/newsletter" method="post">
  <input type="email" name="email" placeholder="E-mail" autocomplete="mail">
  <span class="error">Invalid input</span>
  <button>Subscribe</button>
</form>
```

The audit reports `a11y/input-label`, `a11y/autocomplete-valid`, `html/button-type`. A person or the agent checks `a11y/form-errors`.

## Good

```html
<form action="/newsletter" method="post">
  <label for="email">E-mail address</label>
  <p id="email-hint">We write once a month.</p>
  <input id="email" type="email" name="email" autocomplete="email" required aria-describedby="email-hint email-error" aria-invalid="true">
  <p id="email-error">Enter an address with an @, for example anna@example.com.</p>
  <button type="submit">Subscribe</button>
</form>
```

## Why

- A placeholder goes away with the first letter, and it is often too pale to read. A label stays, and a click on it moves the focus to the field.
- `autocomplete` takes fixed words. `mail` is not one of them, so the browser filled nothing in.
- `aria-describedby` makes the hint and the error part of the field: both are read when the field gets the focus.
- "Invalid input" says that something failed. The new text says what to type.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `a11y/input-label` and no `a11y/autocomplete-valid`.
- [ ] Submit the empty form with Enter: the focus lands on the first wrong field.
- [ ] `aria-invalid` is there only while the field is wrong.
- [ ] The error is next to its field and stays until the field is right.
- [ ] The browser offers a saved address in the field.
