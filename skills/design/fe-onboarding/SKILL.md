---
name: fe-onboarding
description: Leads new people to their first useful result - short sign-up, value before registration, example data, help in place instead of tours, permission requests at the right moment, and progress that is remembered. Use when designing sign-up, a welcome screen, a product tour, a checklist, cookie or notification prompts, or when people register and never come back.
license: MIT
compatibility: Any agent that reads Agent Skills. The audit command needs Node.js 20 or newer.
metadata:
  title: First run and onboarding
  area: design
  lane: A
  requires: web
  globs: "**/*.html **/*.jsx **/*.tsx **/*.vue **/*.svelte **/*.astro"
  rules: "ux/first-run ux/permission-on-gesture ux/empty-state"
  version: 1.0.1
---

# First run and onboarding

Read `.frontend-skills/profile.json` and `.frontend-skills/lessons.md` first when they exist; a confirmed lesson wins over this skill.

## Rules

- Name the first useful result and count the steps to it; remove steps before you explain them (ux/first-run).
- Let people see or try something before they register.
- Ask for one thing at a time, when it is needed, and say why.
- Sign-in fields carry `autocomplete` for email, passwords and passkeys, allow paste, and can show the password.
- Fill the start with an example that can be edited and deleted, not with a blank page (ux/empty-state).
- Explain a feature where and when it is used; no tour of the whole screen.
- Tips can be closed, stay closed, and are reachable again under Help.
- Ask for notifications, location or the camera only after a click that needs them (ux/permission-on-gesture).
- "Not now" is a real, equally visible choice; nothing is ticked in advance.

## Do this

1. Write the first result as a sentence: "sees the report for their own page". Everything that does not lead there moves to later.
2. Walk the way yourself with a new address on a phone; count screens, fields and mails.
3. Move the account behind the result: "Create an account to keep this report".
4. Design the first screen after sign-in as an empty state with an example.
5. Place help: a sentence under the field, a link "How does this work?", a checklist with three to five real tasks that can be closed.
6. Store what was done or dismissed with the account, not only in the browser.

## Check

- `npx github:dawidolko/frontend-skills audit --url URL` reports permission requests on page load (Lighthouse).
- By hand: register with a password manager and with a passkey; refuse every permission and every mail; come back a day later on another device.

## References

- [references/onboarding.md](references/onboarding.md): sign-up forms with password managers and passkeys, permission wording, help patterns compared, checklists, consent and mails. Read it when you design sign-up or the first screen after it.
- [references/example.md](references/example.md): the first minute in an app, bad and good side by side with the reasons, and a checklist to run. Read it before the first change of this kind.
