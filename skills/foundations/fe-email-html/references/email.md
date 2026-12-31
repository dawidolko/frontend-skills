# HTML email reference

Depth for `fe-email-html`. Checked 2026-12-31 with react-email 6.11 and MJML 5.4.

## Skeleton [email/layout-table-role] [email/style-in-head]

```html
<!doctype html>
<html lang="en" dir="ltr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light dark">
  <title>Your order 1204 is on its way</title>
  <style>@media (prefers-color-scheme: dark) { .paper { background: #18211f !important; color: #eef3f1 !important } }</style>
</head>
<body style="margin: 0; background: #f2f5f4">
  <div style="display: none; max-height: 0; overflow: hidden">It arrives on Tuesday before noon.</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding: 24px 12px">
    <table role="presentation" class="paper" width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; background: #ffffff; color: #142221">
      <tr><td style="padding: 32px; font: 16px/1.5 Arial, sans-serif">
        <h1 style="margin: 0 0 16px; font-size: 24px; line-height: 1.25">Your order is on its way</h1>
        <p style="margin: 0 0 24px">Two things, 240 zł, to Lipowa 4, Rzeszów.</p>
        <a href="https://example.com/orders/1204" style="display: inline-block; padding: 14px 24px; background: #005e55; color: #ffffff; text-decoration: none; border-radius: 6px">Follow the parcel</a>
      </td></tr>
    </table>
  </td></tr></table>
</body>
</html>
```

## Outlook for Windows

The classic app draws with the engine of Word: no `border-radius`, no padding on links, no `max-width`. Give it a fixed table in a conditional comment, and let the button be square there:

```html
<!--[if mso]><table role="presentation" width="600" align="center"><tr><td><![endif]-->
…
<!--[if mso]></td></tr></table><![endif]-->
```

## React Email [email/no-flex-grid]

```tsx
import { Body, Button, Column, Container, Head, Html, Img, Preview, Row, Text } from 'react-email'

export default function Shipped({ order }: Props) {
  return (
    <Html lang={order.locale}>
      <Head />
      <Preview>{`It arrives on ${order.day}.`}</Preview>
      <Body style={body}>
        <Container style={paper}>
          <Row>
            <Column><Text>Teapot</Text></Column>
            <Column align="right"><Text>120 zł</Text></Column>
          </Row>
          <Button href={`${SITE}/orders/${order.id}`} style={button}>Follow the parcel</Button>
        </Container>
      </Body>
    </Html>
  )
}
```

`render(<Shipped … />, { plainText: true })` gives a text part to start from. Version 6 has the components in `react-email`; older projects import them from `@react-email/components`.

## Dark mode

| Client | What happens |
| --- | --- |
| Apple Mail | reads `prefers-color-scheme`, so your dark colours are used |
| Gmail on iOS, Outlook | invert or shift the colours themselves |
| Gmail on the web | leaves the message as it is |

Choose colours that also survive inversion: a dark green on white is safe, pure black and white swap hard.

## Headers and sending

- `List-Unsubscribe` with an `https` address and `List-Unsubscribe-Post: List-Unsubscribe=One-Click`, for messages to lists.
- From an address that answers. "noreply" throws away the questions people send back.
- Never put a secret in a link that lives long: a reset link works once and for a short time, and the message says for how long.

## Sources

- Gmail, CSS support: https://developers.google.com/workspace/gmail/design/css
- Can I email: https://www.caniemail.com/
- React Email, Components: https://react.email/docs/components/html
- MJML, Documentation: https://documentation.mjml.io/
- RFC 8058, One-Click Unsubscribe: https://www.rfc-editor.org/rfc/rfc8058
- Google, Email sender guidelines: https://support.google.com/a/answer/81126
