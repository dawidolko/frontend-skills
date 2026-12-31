<!-- Written by tools/docs.mjs from skills/workflow/fe-fix/SKILL.md. Change the skill, not this page. -->

# Fix findings (`fe-fix`)

Fixes front-end audit findings by rule id - smallest correct change first, shared components before pages, the rule's own fix and source, re-running audit --changed after each fix, and never suppressing a finding without the rule id and a reason. Use when asked to fix audit findings, a rule id such as a11y/input-label, the problems in frontend-report.md, or "make the audit pass".

| | |
| --- | --- |
| Area | Workflow |
| Installed when the project has | any front end |
| Loaded for files like | `**/frontend-report.md` `**/.frontend-skills/**` |
| Size (estimated tokens) | 90 always, 766 when used, 312 and 814 for the reference |
| Source | [SKILL.md](../../skills/workflow/fe-fix/SKILL.md), [example.md](../../skills/workflow/fe-fix/references/example.md), [fixing.md](../../skills/workflow/fe-fix/references/fixing.md) |

## What it tells the agent

- Commit or stash first, then let `npx github:dawidolko/frontend-skills audit --fix` do what needs no decision; read its diff and decide on the ones it lists.
- Work from the audit, by rule id: `npx github:dawidolko/frontend-skills audit --json`, then `explain <id>` for the fix and source.
- Fix the cause in the shared component, layout or token, not each page that uses it.
- Make the smallest change that fixes the rule; do not refactor or restyle around it.
- Use the project's helpers and components (`profile.helpers`, lessons) in the fix.
- After each fix, run `audit --changed` and the project's lint and tests (tooling/use-project-scripts).
- Never suppress to pass: an `fs-ignore` names the rule id and a reason, or the finding stays (tooling/ignore-with-reason).
- Never weaken `audit.failOn`, budgets or a rule, and never run `--update-baseline`, to make the audit pass; the baseline is the person's decision.
- A static fix that needs judgement (alt text wording, error message text, labels) gets a short note for the person to confirm.
- Fixing one finding must not create another: check the rule ids of the skill for that area.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`tooling/ignore-with-reason`](../../rules/tooling/ignore-with-reason/rule.md) | moderate | a person | Every fs-ignore comment names the rule id it silences and says why; a bare fs-ignore silences every rule on the line. |
| [`tooling/use-project-scripts`](../../rules/tooling/use-project-scripts/rule.md) | minor | a person | Run checks through the project's own scripts and package manager; never install tools globally or switch package managers. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-fix
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-fix/)
