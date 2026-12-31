<!-- Written by tools/docs.mjs from skills/workflow/fe-review/SKILL.md. Change the skill, not this page. -->

# Review a change (`fe-review`)

Reviews a diff or pull request of front-end code - runs audit --lines, maps the touched files to their skills, walks the manual rules of those skills (keyboard, screen reader, motion, content), and reports findings by rule id with file, line and fix. Use when asked to review a pull request, a branch, staged changes or a component, or "check my changes before I push".

| | |
| --- | --- |
| Area | Workflow |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.html` `**/*.jsx` `**/*.tsx` `**/*.js` `**/*.vue` `**/*.svelte` and more |
| Size (estimated tokens) | 80 always, 856 when used, 435 and 789 for the reference |
| Source | [SKILL.md](../../skills/workflow/fe-review/SKILL.md), [example.md](../../skills/workflow/fe-review/references/example.md), [review.md](../../skills/workflow/fe-review/references/review.md) |

## What it tells the agent

- Start with the tool: `npx github:dawidolko/frontend-skills audit --lines --base <target branch> --json`: only findings on lines the change added or edited.
- Review only what the change touches; mention older problems once, separately, without blocking on them.
- Map each touched file to its skills (by file type and framework) and walk their manual rules too.
- Report every finding as rule id, `file:line`, one sentence why, and the fix; link `explain <id>` instead of pasting rule text.
- New `fs-ignore` comments need a rule id and a reason (tooling/ignore-with-reason).
- Interactive changes get a keyboard and screen reader check: no traps, announced status messages, focus not hidden (a11y/no-keyboard-trap, a11y/status-message-live, a11y/focus-not-obscured).
- Test changes: no `.only`, no fixed waits, assertions that users would notice (test/no-focused-tests).
- Separate blocking findings (at or above `failOn`) from suggestions; never block on taste.
- Never approve on the audit alone; say what was checked automatically and what still needs a person.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`tooling/ignore-with-reason`](../../rules/tooling/ignore-with-reason/rule.md) | moderate | a person | Every fs-ignore comment names the rule id it silences and says why; a bare fs-ignore silences every rule on the line. |
| [`a11y/no-keyboard-trap`](../../rules/a11y/no-keyboard-trap/rule.md) | critical | a person | Keyboard focus can always leave a component with Tab, Shift+Tab or Escape; only an open modal keeps focus inside. |
| [`a11y/status-message-live`](../../rules/a11y/status-message-live/rule.md) | serious | a person | Messages that appear without moving focus (saved, results, errors, progress) are announced through a live region. |
| [`a11y/focus-not-obscured`](../../rules/a11y/focus-not-obscured/rule.md) | serious | a person | Sticky headers, footers, cookie banners and chat widgets never fully cover the element that has keyboard focus. |
| [`test/no-focused-tests`](../../rules/test/no-focused-tests/rule.md) | serious | audit | No focused tests (.only, fit, fdescribe) are committed; they silently skip the rest of the suite. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-review
```

It works together with [`fe-a11y-forms`](fe-a11y-forms.md), [`fe-a11y-dialog`](fe-a11y-dialog.md).

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-review/)
