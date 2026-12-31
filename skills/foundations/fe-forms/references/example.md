# Worked example: an order form that phones understand

The task: "Ask for a postal code, a quantity and a new password."

## Bad

```html
<form method="post">
  <input type="number" name="postcode" placeholder="Postal code">
  <input type="text" name="email" placeholder="E-mail">
  <input type="password" name="password" autocomplete="off">
  <button>Order</button>
</form>
```

The audit reports `a11y/input-label`, `html/no-number-for-codes`, `html/password-autocomplete`, `html/button-type`, `html/input-type`.

## Good

```html
<form action="/order" method="post">
  <label for="postcode">Postal code</label>
  <input id="postcode" type="text" name="postcode" inputmode="numeric" autocomplete="postal-code" required>
  <label for="email">E-mail</label>
  <input id="email" type="email" name="email" autocomplete="email" required>
  <label for="password">New password</label>
  <input id="password" type="password" name="password" autocomplete="new-password" minlength="12" required>
  <button type="submit">Order</button>
</form>
```

## Why

- `type="number"` drops a leading zero, changes with the mouse wheel and shows arrows. A code is text with a numeric keyboard.
- `type="email"` brings the @ to the keyboard and checks the address.
- `autocomplete="off"` on a password stops the password manager from making a strong one. `new-password` asks for it.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no finding under `html/` for the form.
- [ ] On a phone each field opens the keyboard that fits it.
- [ ] The form can be sent with Enter, and without JavaScript.
- [ ] The server checks the same things again.
