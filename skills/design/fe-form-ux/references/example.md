# Worked example: an address form that forgives

The task: "Ask for a delivery address."

## Bad

```html
<form action="/address" method="post">
  <label for="street">Street *</label>
  <input id="street" name="street" onpaste="return false">
  <label for="country">Country</label>
  <select id="country" name="country" required>
    <option value="pl">Poland</option>
    <option value="cz">Czechia</option>
  </select>
  <button type="reset">Clear</button>
  <button type="submit" disabled>Continue</button>
</form>
```

The audit reports `a11y/paste-allowed`, `html/required-select-placeholder`, `js/no-inline-handlers`, `ux/no-reset-button`. A person or the agent checks `ux/validation-timing`, `ux/keep-input`.

## Good

```html
<form action="/address" method="post">
  <label for="street">Street and number</label>
  <input id="street" name="street" autocomplete="street-address" required>
  <label for="floor">Floor or door (optional)</label>
  <input id="floor" name="floor">
  <label for="country">Country</label>
  <select id="country" name="country" autocomplete="country" required>
    <option value="">Choose a country</option>
    <option value="pl">Poland</option>
    <option value="cz">Czechia</option>
  </select>
  <button type="submit">Continue to payment</button>
</form>
```

## Why

- A disabled button does not say what is missing. An active one takes the person to the first empty field.
- `required` on a list whose first option is a real country checks nothing: Poland was chosen for everybody.
- Forbidden pasting makes people retype what they have ready.
- "Clear" stands next to "Continue" and destroys two minutes of work.
- Few fields are optional, so those are marked, in words.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `ux/no-reset-button` and no `a11y/paste-allowed`.
- [ ] Leave a field wrong and go on: the message comes after leaving the field, not while typing.
- [ ] Send with an error: everything that was typed is still there.
- [ ] Each field can be explained: what would not work without it?
