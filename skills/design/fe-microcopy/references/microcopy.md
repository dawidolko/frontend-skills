# Interface text reference

Depth for `fe-microcopy`. Rule ids in brackets: `frontend-skills explain <id>`.

## Buttons and links [ux/button-verb, a11y/link-text]

| Instead of | Write |
| --- | --- |
| Submit | Send message |
| OK / Cancel | Delete the photo / Keep it |
| Yes / No | Leave without saving / Keep editing |
| Learn more | How returns work |
| Click here | Download the price list (PDF, 340 kB) |
| Next | Continue to payment |
| Get started | Create a free account |

While something runs: "Sending…". Afterwards: "Sent". Keep the width of the button.

## Errors [ux/plain-errors]

Formula: what to do + the name of the field + an example when the format is not obvious.

| Cause | Instead of | Write |
| --- | --- | --- |
| Empty | This field is required | Enter your email address |
| Format | Invalid date | Enter the date of birth like this: 27 3 1998 |
| Too long | Max length exceeded | Shorten the message to 500 characters; it has 612 |
| Range | Out of range | The delivery date must be today or later |
| Taken | User exists | This address already has an account. Sign in or use another address |
| Choice | Please select an option | Choose how we should deliver |
| System | Error 0x80 | We could not save the changes. They are still in the form; try again |

Never joke in an error. Describe the value, not the person.

## Dialogs

- Title: the question with the object. "Delete the folder Invoices?"
- Text: only what is not in the title: the consequence. "The 12 files in it will be deleted too."
- Buttons: the verb of the title, and what stays.

## Empty states and notifications

- Empty: what belongs here, how it gets here, one action. "No saved tents. Choose the heart on a tent to find it here again."
- Notification: who, what, where. "Anna commented on Ridge 2", not "You have a new notification".
- Success: the fact. "Address saved". Not "Awesome! Your address was saved successfully!"

## Words to avoid

| Word | Why | Instead |
| --- | --- | --- |
| please, sorry (everywhere) | noise after the third time | keep it for our own mistakes |
| simply, just, easy | insults those who struggle | leave it out |
| seamless, powerful, robust, next level | true of every product | the fact that makes it so |
| utilize, leverage, in order to | long for nothing | use, to |
| "not only … but also", "It is not X. It is Y." | patterns common in generated text | say Y |
| click, tap, see | depend on the device or the sense | choose, open, find |
| user, submit, invalid, null | the language of the system | you, send, the reason |

Three adjectives in a row, a dash in each sentence and a rhetorical question as a heading give the same impression.

## Dates, numbers, units

- Let `Intl` write them (`fe-i18n`): "3 May 2027", "€1,284.50", "1.284,50 €".
- Relative time only for the recent past ("5 minutes ago"), with the exact time in `<time datetime>` or beside it.
- An approximate number says so: "about 20 minutes".
- "0 results" becomes a sentence.

## Ready for translation

```json
{
  "cart.items": "{count, plural, =0 {Your cart is empty} one {# item in your cart} other {# items in your cart}}",
  "order.shippedBy": "{carrier} delivers your order on {date}."
}
```

- One key for one meaning: "Open" the verb and "Open" the state are two keys.
- Never build a sentence from parts; word order and endings change.
- Give the translator the place, the limit and the meaning of each placeholder.
- Let boxes grow: short English labels may double in length.

## Sources

- GOV.UK, Writing for GOV.UK: https://www.gov.uk/guidance/content-design/writing-for-gov-uk
- GOV.UK Design System, Error message: https://design-system.service.gov.uk/components/error-message/
- W3C WAI, Writing for Web Accessibility: https://www.w3.org/WAI/tips/writing/
- WCAG 2.2, Understanding SC 3.3.3: https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html
- W3C, Text size in translation: https://www.w3.org/International/articles/article-text-size
