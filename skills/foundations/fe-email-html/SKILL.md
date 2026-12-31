---
name: fe-email-html
description: Writes HTML emails that survive Gmail, Outlook and Apple Mail - table layout, inline styles, dark mode, preview line, real text buttons, plain text part, React Email and MJML. Use when writing or fixing a newsletter, a receipt, a password reset or any message template, when an email looks broken in Outlook, or when a project uses react-email, MJML, jsx-email or nodemailer.
license: MIT
compatibility: Any agent that reads Agent Skills. The audit command needs Node.js 20 or newer.
metadata:
  title: HTML email
  area: foundations
  lane: B
  requires: email
  globs: "**/emails/** **/*.mjml **/*email*"
  rules: "email/no-flex-grid email/layout-table-role email/absolute-urls email/style-in-head email/works-without-pictures a11y/html-lang a11y/img-alt"
  version: 1.1.0
---

# HTML email

Read `.frontend-skills/profile.json` and `.frontend-skills/lessons.md` first when they exist; a confirmed lesson wins over this skill.

## Rules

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

## Do this

1. Write the subject, the preview line and the one action first. Then the text. Then the layout.
2. Use the tool of the project (React Email, MJML, Maizzle). By hand, start from the skeleton in the reference.
3. Put the address of the site, the colours and the sizes in one place.
4. Send the plain text part too, written, not stripped from HTML.
5. Keep the HTML under 102 KB, because Gmail cuts what is longer and hides the unsubscribe link with it.
6. Test in Outlook for Windows, Gmail on Android and Apple Mail in dark mode, with pictures off once.

## Check

- `npx github:dawidolko/frontend-skills audit emails` finds flexbox, tables without a role, short addresses and misplaced styles.
- By hand: read the message aloud from the plain text part; it says who writes, why, and what to do.

## References

- [references/email.md](references/email.md): a skeleton, a button for Outlook, dark mode, React Email and MJML, headers and a test list. Read it when you start a template or repair one.
- [references/example.md](references/example.md): the letter that confirms an order, bad and good side by side with the reasons, and a checklist to run. Read it before the first change of this kind.
