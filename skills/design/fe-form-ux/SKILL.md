---
name: fe-form-ux
description: Designs forms that people finish - fewer questions, one column, clear labels and hints, the right moment for validation, error summaries, long forms in steps, a page to check the answers, and input that is never lost. Use when designing or reviewing a sign-up, checkout, contact, settings or multi-step form, or when people abandon a form or complain about errors.
license: MIT
compatibility: Any agent that reads Agent Skills. The audit command needs Node.js 20 or newer.
metadata:
  title: Form design
  area: design
  lane: A
  requires: web
  globs: "**/*.html **/*.jsx **/*.tsx **/*.vue **/*.svelte **/*.astro"
  rules: "ux/disabled-submit ux/validation-timing ux/keep-input ux/review-before-submit ux/no-reset-button a11y/paste-allowed a11y/form-errors html/required-select-placeholder"
  version: 1.0.1
---

# Form design

Read `.frontend-skills/profile.json` and `.frontend-skills/lessons.md` first when they exist; a confirmed lesson wins over this skill.

## Rules

- Ask only what the next step needs; each question must have an owner who uses the answer.
- One column, labels above the fields, field width that hints at the length of the answer.
- Mark the optional fields when most are required; say why you ask for something personal.
- The submit button stays enabled (ux/disabled-submit); there is no reset button (ux/no-reset-button).
- Check on submit, or when the person leaves a field, never at each key; clear the error as soon as it is solved (ux/validation-timing).
- Errors stand at the field and in a summary at the top with links (a11y/form-errors).
- Typed text survives errors, reloads and an expired session (ux/keep-input).
- Accept every reasonable format and paste (a11y/paste-allowed); clean it in code.
- Money, contracts and several steps end with a page to check the answers (ux/review-before-submit).
- Radio buttons for two to six choices, a select for more, a search field for very many.

## Do this

1. List the questions with who needs the answer and what happens without it. Delete, postpone or work out what you can.
2. Order them the way people think: easy and relevant first, payment and consent last. Group with `<fieldset>` and `<legend>`.
3. Choose the native control and its attributes (`type`, `autocomplete`, `inputmode`, `enterkeyhint`): see `fe-forms`.
4. Write label, hint and each error text before you write code.
5. Validate on the server and return the values with the errors; the browser check is a convenience on top.
6. On failure move focus to the summary or the first wrong field. While sending, keep the button in place and ignore a second click.
7. For long forms: one topic per page, a real address per step, the back button works, progress is saved.

## Check

- `npx github:dawidolko/frontend-skills audit --changed` reports submit buttons tied to validity, reset buttons, blocked paste and missing labels.
- By hand: fill it in on a phone with autofill; submit it empty; submit one mistake; press back and forward; let the session end in the middle.

## References

- [references/form-design.md](references/form-design.md): which control for which answer, layout, validation timing with code, the error summary, long forms, saved drafts, and names, addresses and dates of the whole world. Read it when you design a form with more than three fields.
- [references/example.md](references/example.md): an address form that forgives, bad and good side by side with the reasons, and a checklist to run. Read it before the first change of this kind.
