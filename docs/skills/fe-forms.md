<!-- Written by tools/docs.mjs from skills/foundations/fe-forms/SKILL.md. Change the skill, not this page. -->

# Native forms and validation (`fe-forms`)

Builds and reviews HTML forms that work natively - the right input types and inputmode, autocomplete tokens, constraint validation and custom messages, select placeholders, file inputs, and submission through the form's submit event. Accessibility of forms is in fe-a11y-forms. Use when writing a form, a field component, validation or a submit handler, or asked "why does this form not validate".

| | |
| --- | --- |
| Area | Foundations |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.html` `**/*.jsx` `**/*.tsx` `**/*.vue` `**/*.svelte` `**/*.astro` and more |
| Size (estimated tokens) | 87 always, 1004 when used, 438 and 1472 for the reference |
| Source | [SKILL.md](../../skills/foundations/fe-forms/SKILL.md), [example.md](../../skills/foundations/fe-forms/references/example.md), [native-forms.md](../../skills/foundations/fe-forms/references/native-forms.md) |

## What it tells the agent

- Put fields in a `<form>`, handle its `submit` event and give it one `<button type="submit">` (html/form-submit, html/button-type).
- Every field has a label; follow `fe-a11y-forms` for errors and groups (a11y/input-label).
- Pick the type for the data: `email`, `tel`, `url`, `search`, `date`, `number` for quantities only (html/input-type).
- Codes of digits use `type="text" inputmode="numeric"`, never `type="number"` (html/no-number-for-codes).
- Fields about the person carry a standard `autocomplete` token (a11y/autocomplete-valid).
- Password fields say `current-password` or `new-password`; never `autocomplete="off"`, never block paste (html/password-autocomplete).
- Validation attributes match the type: `pattern` and `maxlength` on text-like types, `min`, `max`, `step` on numbers and dates (html/constraint-attr-type).
- A required single select starts with `<option value="">` (html/required-select-placeholder).
- Validate on the server too; client checks are a convenience.
- Never disable the submit button to signal invalid input; let submit run and show the errors.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`html/input-type`](../../rules/html/input-type/rule.md) | minor | audit | An input for an email address, phone number or URL uses type email, tel or url, not text. |
| [`html/no-number-for-codes`](../../rules/html/no-number-for-codes/rule.md) | moderate | audit | Codes made of digits (postal codes, card numbers, one-time codes, PINs) use type text with inputmode numeric, not type number. |
| [`html/password-autocomplete`](../../rules/html/password-autocomplete/rule.md) | moderate | audit | Password fields say current-password (sign-in) or new-password (sign-up, change) in autocomplete, and never use autocomplete off. |
| [`html/constraint-attr-type`](../../rules/html/constraint-attr-type/rule.md) | moderate | audit | Validation attributes match the input type (pattern and maxlength on text-like types, min, max and step on number and date types). |
| [`html/required-select-placeholder`](../../rules/html/required-select-placeholder/rule.md) | moderate | audit | A required single-choice select starts with an empty placeholder option (value=""), so the required check can fail. |
| [`html/form-submit`](../../rules/html/form-submit/rule.md) | moderate | a person | Fields sit in a form that is handled on its submit event with a submit button, so Enter, autofill and native validation work. |
| [`a11y/input-label`](../../rules/a11y/input-label/rule.md) | critical | audit | Every form field has a programmatic label (label element, aria-label or aria-labelledby); a placeholder is not a label. |
| [`a11y/autocomplete-valid`](../../rules/a11y/autocomplete-valid/rule.md) | serious | audit | An autocomplete attribute holds only tokens the HTML standard defines (email, given-name, new-password…). |
| [`html/button-type`](../../rules/html/button-type/rule.md) | minor | audit | Every button states its type (button, submit or reset); the default is submit. |
| [`html/nested-form`](../../rules/html/nested-form/rule.md) | serious | audit | A form is never placed inside another form. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-forms
```

It works together with [`fe-a11y-forms`](fe-a11y-forms.md).

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-forms/)
