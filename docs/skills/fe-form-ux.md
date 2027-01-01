<!-- Written by tools/docs.mjs from skills/design/fe-form-ux/SKILL.md. Change the skill, not this page. -->

# Form design (`fe-form-ux`)

Designs forms that people finish - fewer questions, one column, clear labels and hints, the right moment for validation, error summaries, long forms in steps, a page to check the answers, and input that is never lost. Use when designing or reviewing a sign-up, checkout, contact, settings or multi-step form, or when people abandon a form or complain about errors.

| | |
| --- | --- |
| Area | Design and UX |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.html` `**/*.jsx` `**/*.tsx` `**/*.vue` `**/*.svelte` `**/*.astro` |
| Size (estimated tokens) | 77 always, 818 when used, 1765 and 1433 for the reference |
| Source | [SKILL.md](../../skills/design/fe-form-ux/SKILL.md), [example.md](../../skills/design/fe-form-ux/references/example.md), [form-design.md](../../skills/design/fe-form-ux/references/form-design.md) |

## What it tells the agent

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

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`ux/disabled-submit`](../../rules/ux/disabled-submit/rule.md) | moderate | audit | The submit button stays enabled; submitting shows what is missing. |
| [`ux/validation-timing`](../../rules/ux/validation-timing/rule.md) | moderate | a person | A field is checked when the person leaves it or submits, not while they still type. |
| [`ux/keep-input`](../../rules/ux/keep-input/rule.md) | serious | a person | Typed text survives an error, a reload, the back button and an expired session. |
| [`ux/review-before-submit`](../../rules/ux/review-before-submit/rule.md) | moderate | a person | A form with money, contracts or several steps ends with a page that shows the answers. |
| [`ux/no-reset-button`](../../rules/ux/no-reset-button/rule.md) | minor | audit | A form has no reset button next to submit. |
| [`a11y/paste-allowed`](../../rules/a11y/paste-allowed/rule.md) | serious | audit | Pasting into a field is never blocked, least of all into a password or code field. |
| [`a11y/form-errors`](../../rules/a11y/form-errors/rule.md) | serious | a person | An input error is shown in text next to the field, tied to it with aria-describedby, and says how to fix it. |
| [`html/required-select-placeholder`](../../rules/html/required-select-placeholder/rule.md) | moderate | audit | A required single-choice select starts with an empty placeholder option (value=""), so the required check can fail. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-form-ux
```

It works together with [`fe-forms`](fe-forms.md).

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-form-ux/)
