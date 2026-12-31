<!-- Written by tools/docs.mjs from skills/foundations/fe-email-html/SKILL.md. Change the skill, not this page. -->

# HTML email (`fe-email-html`)

Writes HTML emails that survive Gmail, Outlook and Apple Mail - table layout, inline styles, dark mode, preview line, real text buttons, plain text part, React Email and MJML. Use when writing or fixing a newsletter, a receipt, a password reset or any message template, when an email looks broken in Outlook, or when a project uses react-email, MJML, jsx-email or nodemailer.

| | |
| --- | --- |
| Area | Foundations |
| Installed when the project has | `email` |
| Loaded for files like | `**/emails/**` `**/*.mjml` `**/*email*` |
| Size (estimated tokens) | 79 always, 756 when used, 1200 and 635 for the reference |
| Source | [SKILL.md](../../skills/foundations/fe-email-html/SKILL.md), [email.md](../../skills/foundations/fe-email-html/references/email.md), [example.md](../../skills/foundations/fe-email-html/references/example.md) |

## What it tells the agent

- Layout is tables and `inline-block`; no flexbox, grid or positioning (email/no-flex-grid).
- A layout table has `role="presentation"` (email/layout-table-role).
- What must not be lost is inline; `<style>` is only for media queries, in the head, under 16,384 characters (email/style-in-head).
- Every address starts with `https://` (email/absolute-urls).
- One column of at most 600 px reads well everywhere and needs no media query.
- The message works with pictures off: real text, `alt`, a button made of a link with padding (email/works-without-pictures).
- `lang` and `dir` on `<html>`, and a real `<title>` (a11y/html-lang).
- Text of 16 px, line height 1.5, links underlined.
- Some clients change colours in dark mode: no text inside pictures, logos on a transparent ground with a light edge.
- A message for many people has an unsubscribe link and the `List-Unsubscribe` headers.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`email/no-flex-grid`](../../rules/email/no-flex-grid/rule.md) | serious | audit | The layout of an email uses tables and inline-block, not flexbox, grid or positioning. |
| [`email/layout-table-role`](../../rules/email/layout-table-role/rule.md) | moderate | audit | A table that only makes the layout of an email has role='presentation'. |
| [`email/absolute-urls`](../../rules/email/absolute-urls/rule.md) | critical | audit | Images and links in an email have a full https address. |
| [`email/style-in-head`](../../rules/email/style-in-head/rule.md) | serious | audit | The style blocks of an email stand in the head and stay under 16,384 characters together. |
| [`email/works-without-pictures`](../../rules/email/works-without-pictures/rule.md) | moderate | a person | An email says what it is about with pictures off, in plain text and in the preview line. |
| [`a11y/html-lang`](../../rules/a11y/html-lang/rule.md) | serious | audit | The html element names the language of the page in a non-empty lang attribute. |
| [`a11y/img-alt`](../../rules/a11y/img-alt/rule.md) | critical | audit | Every img and area element has an alt attribute; a decorative image has alt="". |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-email-html
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-email-html/)
