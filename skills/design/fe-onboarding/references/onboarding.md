# First run reference

Depth for `fe-onboarding`. Rule ids in brackets: `frontend-skills explain <id>`.

## Order of a first visit

| Step | Ask | Cut when |
| --- | --- | --- |
| Landing page | Does it show the result itself? | it only describes it |
| Try | Can one real case be done without an account? | nothing has to be stored |
| Account | Email and one way to sign in | name, phone and company are not used now |
| Confirm the address | Can they go on meanwhile? | nothing is sent to others yet |
| Setting up | Which one choice changes what they see? | a default is right for most |
| First screen | One example, one action | |

## Sign-up

```html
<form method="post" action="/sign-up">
  <label for="email">Email</label>
  <input id="email" name="email" type="email" autocomplete="username" required>
  <label for="new-password">Password</label>
  <input id="new-password" name="password" type="password" autocomplete="new-password" minlength="15" aria-describedby="rule" required>
  <p id="rule">At least 15 characters. A short sentence works well.</p>
  <button type="submit">Create account</button>
</form>
```

- Ask for length, not for a mix of signs. Check against known leaked passwords on the server.
- Offer "Show password" as a button, and one field instead of two.
- "This address already has an account" is kind, but tells strangers who is a customer. Where that matters, answer the same for both and send a mail.
- Passkeys: `autocomplete="username webauthn"` on the sign-in field lets the browser offer them there. Offer to create one after a successful sign-in.
- Signing in with other services: few of them, and remind returning people which one they used.

## Permissions [ux/permission-on-gesture]

| Permission | A good moment | Without it |
| --- | --- | --- |
| Location | button "Shops near me" | field for town or postcode |
| Notifications | after ordering: "Tell me when it ships" | mail |
| Camera | button "Scan the code" | type the code |
| Clipboard | button "Paste the link" | normal paste |
| Install as an app | after a few visits, in the menu | the website |

Say first in the page what happens, then let the browser ask. Look before with `navigator.permissions.query()`; when the state is `denied`, explain how to change it instead of showing a button that does nothing.

## Help compared

| Form | Good for | Weak at |
| --- | --- | --- |
| Sentence beside the control | one decision | long subjects |
| Empty state | what a page is for | later, when it is full |
| Example data | complex tools | must be easy to delete |
| Checklist | three to five tasks in any order | features nobody asked for |
| Tooltip | naming an icon | anything that must be read |
| Tour | a changed screen that people already know | a first visit: closed and forgotten |
| Video | showing a movement | searching, quiet rooms; needs captions |

A tip that opens by itself is not a dialog: it does not take focus, it closes with Escape, and it covers nothing the person needs.

## Checklist

- Three to five tasks, each a link to the place where it is done, ticked by the system when it is really done.
- "Hide this list" is visible. The list does not come back.

## Consent

- "Accept" and "Refuse" have the same size, look and distance.
- The page works after refusing. Nothing optional loads before the answer.
- A banner, not a wall: no trap for the keyboard.
- Changing the choice is as easy as making it: a link in the footer.

## Coming back

Greet with the work: the last thing opened, what changed since then. A mail after sign-up has one subject and one link, to the point where the person stopped.

## Sources

- GOV.UK Design System, Start using a service: https://design-system.service.gov.uk/patterns/start-using-a-service/
- GOV.UK Design System, Passwords: https://design-system.service.gov.uk/patterns/passwords/
- NIST SP 800-63B-4, Authentication and Authenticator Management: https://pages.nist.gov/800-63-4/sp800-63b.html
- web.dev, Sign-up form best practices: https://web.dev/articles/sign-up-form-best-practices
- web.dev, Passkey form autofill: https://web.dev/articles/passkey-form-autofill
- MDN, Permissions API: https://developer.mozilla.org/en-US/docs/Web/API/Permissions_API
