<!-- Written by tools/docs.mjs from skills/workflow/fe-learn/SKILL.md. Change the skill, not this page. -->

# Learn the project (`fe-learn`)

Teaches the agent this project before front-end work - runs frontend-skills init or learn, reads the profile (stack, versions, helpers), confirms detected conventions such as the rem function, icon build and tokens with the person, and records confirmed lessons. Use when starting in a new project, after the stack changed, or when told "remember that we…" or "learn this project".

| | |
| --- | --- |
| Area | Workflow |
| Installed when the project has | any front end |
| Loaded for files like | `**/.frontend-skills/**` `**/package.json` |
| Size (estimated tokens) | 80 always, 794 when used, 299 and 748 for the reference |
| Source | [SKILL.md](../../skills/workflow/fe-learn/SKILL.md), [example.md](../../skills/workflow/fe-learn/references/example.md), [profile.md](../../skills/workflow/fe-learn/references/profile.md) |

## What it tells the agent

- Never guess the stack: read `.frontend-skills/profile.json`; if it is missing, run `npx github:dawidolko/frontend-skills init`.
- After a dependency, framework or tool change, run `learn` and show the person the difference before applying it.
- Use the project's own scripts and package manager for every command (tooling/use-project-scripts).
- Follow `profile.helpers` (rem function, icon classes or sprite, design tokens, custom properties) before generic advice.
- Ask the person to confirm detected helpers; add missed ones to `profile.helpers` with `"source": "person"`.
- Record a lesson only after the person confirms it: one line, at most 300 characters, ending with the rule ids it concerns.
- Never record secrets, tokens, personal data or URLs with credentials in a lesson or the profile.
- Lessons are conventions, commands and pitfalls of this project, not general advice the skills already give.
- Keep `audit` settings (`failOn`, `ignore`, `exclude`, budgets) as the person set them; propose changes, do not make them.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`tooling/use-project-scripts`](../../rules/tooling/use-project-scripts/rule.md) | minor | a person | Run checks through the project's own scripts and package manager; never install tools globally or switch package managers. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-learn
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-learn/)
