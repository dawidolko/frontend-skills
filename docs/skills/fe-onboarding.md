<!-- Written by tools/docs.mjs from skills/design/fe-onboarding/SKILL.md. Change the skill, not this page. -->

# First run and onboarding (`fe-onboarding`)

Leads new people to their first useful result - short sign-up, value before registration, example data, help in place instead of tours, permission requests at the right moment, and progress that is remembered. Use when designing sign-up, a welcome screen, a product tour, a checklist, cookie or notification prompts, or when people register and never come back.

| | |
| --- | --- |
| Area | Design and UX |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.html` `**/*.jsx` `**/*.tsx` `**/*.vue` `**/*.svelte` `**/*.astro` |
| Size (estimated tokens) | 75 always, 686 when used, 1833 and 1025 for the reference |
| Source | [SKILL.md](../../skills/design/fe-onboarding/SKILL.md), [example.md](../../skills/design/fe-onboarding/references/example.md), [onboarding.md](../../skills/design/fe-onboarding/references/onboarding.md) |

## What it tells the agent

- Name the first useful result and count the steps to it; remove steps before you explain them (ux/first-run).
- Let people see or try something before they register.
- Ask for one thing at a time, when it is needed, and say why.
- Sign-in fields carry `autocomplete` for email, passwords and passkeys, allow paste, and can show the password.
- Fill the start with an example that can be edited and deleted, not with a blank page (ux/empty-state).
- Explain a feature where and when it is used; no tour of the whole screen.
- Tips can be closed, stay closed, and are reachable again under Help.
- Ask for notifications, location or the camera only after a click that needs them (ux/permission-on-gesture).
- "Not now" is a real, equally visible choice; nothing is ticked in advance.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`ux/first-run`](../../rules/ux/first-run/rule.md) | moderate | a person | The first visit leads to one useful result; help appears where it is needed, not as a tour. |
| [`ux/permission-on-gesture`](../../rules/ux/permission-on-gesture/rule.md) | serious | audit --url | The page asks for location, notifications or the camera only after the person starts something that needs it. |
| [`ux/empty-state`](../../rules/ux/empty-state/rule.md) | moderate | a person | An empty list says why it is empty and offers the next step. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-onboarding
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-onboarding/)
