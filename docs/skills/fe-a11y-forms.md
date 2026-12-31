<!-- Written by tools/docs.mjs from skills/accessibility/fe-a11y-forms/SKILL.md. Change the skill, not this page. -->

# Accessible forms (`fe-a11y-forms`)

Builds and reviews accessible forms in any stack (HTML, React, Vue, Svelte, Angular, Astro) to WCAG 2.2 AA as a target - labels, autocomplete, required fields, grouping, error messages, focus after submit, sign-in without memory tests. Use when writing or changing a form, an input component, validation or a sign-in or checkout flow, or when asked "is this form accessible".

| | |
| --- | --- |
| Area | Accessibility |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.html` `**/*.jsx` `**/*.tsx` `**/*.vue` `**/*.svelte` `**/*.astro` and more |
| Size (estimated tokens) | 92 always, 921 when used, 468 and 1223 for the reference |
| Source | [SKILL.md](../../skills/accessibility/fe-a11y-forms/SKILL.md), [example.md](../../skills/accessibility/fe-a11y-forms/references/example.md), [forms.md](../../skills/accessibility/fe-a11y-forms/references/forms.md) |

## What it tells the agent

- Every field has a programmatic label: `<label for>` + `id`, a wrapping `<label>`, or `aria-labelledby`; a placeholder is never the label (a11y/input-label).
- Personal-data fields carry a standard `autocomplete` token (`email`, `given-name`, `tel`, `postal-code`, `new-password`) (a11y/autocomplete-valid).
- Errors are text next to the field, linked with `aria-describedby`, marked with `aria-invalid="true"`, and say how to fix the input (a11y/form-errors).
- Required fields say so in the label text or with a visible marker explained once, plus the `required` attribute.
- Related choices (radio groups, an address block) sit in `<fieldset>` with a `<legend>`.
- The submit control is `<button type="submit">`; other buttons in a form are `type="button"` (html/button-type).
- Never block paste into password or code fields, never ask for the same data twice in one flow, never use a puzzle or memory test as the only way to sign in (WCAG 3.3.7, 3.3.8).
- Never rely on colour alone for an error or a required marker.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`a11y/input-label`](../../rules/a11y/input-label/rule.md) | critical | audit | Every form field has a programmatic label (label element, aria-label or aria-labelledby); a placeholder is not a label. |
| [`a11y/autocomplete-valid`](../../rules/a11y/autocomplete-valid/rule.md) | serious | audit | An autocomplete attribute holds only tokens the HTML standard defines (email, given-name, new-password…). |
| [`a11y/form-errors`](../../rules/a11y/form-errors/rule.md) | serious | a person | An input error is shown in text next to the field, tied to it with aria-describedby, and says how to fix it. |
| [`html/button-type`](../../rules/html/button-type/rule.md) | minor | audit | Every button states its type (button, submit or reset); the default is submit. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-a11y-forms
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-a11y-forms/)
