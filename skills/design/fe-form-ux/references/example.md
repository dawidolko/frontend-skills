# Worked example: an address form that forgives

The task: "Ask for a delivery address."

## Bad

```html
<style>
  form { max-width: 24rem; margin: 0 auto; padding: 32px; border-radius: 24px; background: #ffffff; box-shadow: 0 20px 50px rgb(0 0 0 / 15%); font-family: Inter, system-ui, sans-serif; text-align: center; }
  form input, form select { width: 100%; margin: 6px 0; padding: 14px; border: 0; border-radius: 12px; background: #f3f4f6; }
  form label { color: #9ca3af; font-size: 12px; }
  form button { width: 48%; padding: 14px; border: 0; border-radius: 12px; background: linear-gradient(90deg, #6366f1, #a855f7); color: #ffffff; }
  form button:disabled { opacity: 0.4; }
</style>
<form action="/address" method="post">
  <h3>Shipping Details 📦</h3>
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

The audit reports `a11y/paste-allowed`, `css/rem-units`, `html/required-select-placeholder`, `js/no-inline-handlers`, `ux/no-reset-button`. A person or the agent checks `ux/validation-timing`, `ux/keep-input`.

## Good

```html
<style>
  .checkout { --paper: #ffffff; --ink: #1c2430; --quiet: #586273; --edge: #7b8494; --act: #1f4a8a; --bad: #a61b1b; display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); max-width: 50rem; background: var(--paper); color: var(--ink); font: 1rem/1.5 "Source Sans 3", system-ui, sans-serif; }
  .checkout form, .checkout aside { padding: 1.5rem; }
  .checkout aside { background: #eef2f7; }
  .checkout h3 { margin: 0 0 1.25rem; font-size: 1.5rem; line-height: 1.2; }
  .checkout aside h3 { font-size: 1.125rem; }
  .field { display: grid; gap: 0.25rem; margin-bottom: 1.25rem; }
  .field label { font-weight: 600; }
  .field label span { color: var(--quiet); font-weight: 400; }
  .field input, .field select { width: 100%; min-height: 2.75rem; padding: 0 0.75rem; border: 1px solid var(--edge); border-radius: 0.25rem; background: var(--paper); color: inherit; font: inherit; }
  .field [aria-invalid] { border: 2px solid var(--bad); }
  .error { margin: 0; color: var(--bad); font-weight: 600; }
  .two { display: grid; grid-template-columns: 7rem minmax(0, 1fr); gap: 0 1rem; align-items: start; }
  .checkout button { min-height: 3rem; padding: 0 1.5rem; border: 0; border-radius: 0.25rem; background: var(--act); color: var(--paper); font: inherit; font-weight: 700; }
  .checkout dl { margin: 0; }
  .checkout dl div { display: flex; justify-content: space-between; gap: 1rem; padding: 0.5rem 0; }
  .checkout dd { margin: 0; white-space: nowrap; }
  .checkout dl .sum { margin-top: 0.5rem; border-top: 1px solid var(--edge); font-size: 1.125rem; font-weight: 700; }
  @media (max-width: 38rem) { .checkout { grid-template-columns: minmax(0, 1fr); } }
</style>
<div class="checkout">
  <form action="/address" method="post" novalidate>
    <h3>Where should we send it?</h3>
    <div class="field"><label for="street">Street and number</label><input id="street" name="street" autocomplete="street-address" value="Polna 3" required></div>
    <div class="field"><label for="floor">Floor or door <span>(optional)</span></label><input id="floor" name="floor"></div>
    <div class="two">
      <div class="field"><label for="code">Postcode</label><input id="code" name="code" autocomplete="postal-code" value="35-01" aria-invalid="true" aria-describedby="code-error" required></div>
      <div class="field"><label for="town">Town</label><input id="town" name="town" autocomplete="address-level2" value="Rzeszów" required></div>
    </div>
    <div class="field"><p class="error" id="code-error">The postcode is one digit short. It looks like 35&#8209;001.</p></div>
    <button type="submit">Continue to payment</button>
  </form>
  <aside aria-labelledby="order"><h3 id="order">Your order</h3>
    <dl><div><dt>Bowl, 2 pieces</dt><dd>118 zł</dd></div><div><dt>Delivery on Friday</dt><dd>14 zł</dd></div><div class="sum"><dt>To pay</dt><dd>132 zł</dd></div></dl></aside>
</div>
```

## Why

- A disabled button does not say what is missing. An active one takes the person to the field that needs something.
- The message says what is wrong and shows the right form. What was typed is still there.
- `required` on a list whose first option is a real country checks nothing: Poland was chosen for everybody.
- "Clear" looks the same as "Continue" and destroys two minutes of work.
- A field has a visible edge and a label in full ink. Pale grey on pale grey looks calm and is found by nobody.
- The order stays in view, so nobody goes back to check what they pay.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `ux/no-reset-button` and no `a11y/paste-allowed`.
- [ ] Leave a field wrong and go on: the message comes after leaving the field, not while typing.
- [ ] Send with an error: everything that was typed is still there.
- [ ] Each field can be explained: what would not work without it?
