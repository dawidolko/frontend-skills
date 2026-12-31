# Worked example: the letter that confirms an order

The task: "Send a confirmation after an order." The first version was copied from the website.

## Bad

```html emails/order.html
<!doctype html>
<html lang="en">
<head>
  <title>Your order</title>
  <link rel="stylesheet" href="/mail.css">
</head>
<body>
  <div style="display:flex;gap:16px">
    <img src="/bowl.jpg" width="120" height="120" alt="Bowl, 14 cm">
    <p>Bowl, 14 cm<br>59 zł</p>
  </div>
  <a href="/orders/118">See the order</a>
</body>
</html>
```

The audit reports `email/absolute-urls`, `email/no-flex-grid`. A person or the agent checks `email/works-without-pictures`.

## Good

```html emails/order.html
<!doctype html>
<html lang="en">
<head>
  <title>Your order 118</title>
  <style>a { color: #005e55; }</style>
</head>
<body>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
    <tr>
      <td width="136"><img src="https://shop.example.com/bowl.jpg" width="120" height="120" alt="Bowl, 14 cm"></td>
      <td style="font:16px/1.5 Arial,sans-serif">Bowl, 14 cm<br>59 zł</td>
    </tr>
  </table>
  <p style="font:16px/1.5 Arial,sans-serif"><a href="https://shop.example.com/orders/118">See order 118</a></p>
</body>
</html>
```

## Why

- Outlook on Windows lays pages out with the engine of Word, and Word does not know flex. A table works in every client.
- `role="presentation"` tells a screen reader that this table is only layout.
- A letter has no address of its own, so `/bowl.jpg` leads nowhere.
- Many clients drop a linked stylesheet. What matters is on the element itself.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit emails` reports nothing.
- [ ] With pictures blocked the letter still says what was ordered, for how much and what happens next.
- [ ] There is a version in plain text, made from the same data.
- [ ] Seen in Gmail, Outlook and Apple Mail, in light and dark.
- [ ] The whole HTML is under 100 KB, or Gmail cuts it.
