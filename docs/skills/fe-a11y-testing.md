<!-- Written by tools/docs.mjs from skills/accessibility/fe-a11y-testing/SKILL.md. Change the skill, not this page. -->

# Accessibility testing (`fe-a11y-testing`)

Plans and runs accessibility tests - axe in component and end-to-end tests for each state, keyboard walkthroughs, screen reader checks with a script, zoom, contrast and forced colours - and writes findings with a WCAG criterion and a fix. Use when adding accessibility tests, before a release, when asked whether something is accessible, or when axe passes and people still cannot use it.

| | |
| --- | --- |
| Area | Accessibility |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.html` `**/*.jsx` `**/*.tsx` `**/*.vue` `**/*.svelte` `**/*.astro` and more |
| Size (estimated tokens) | 85 always, 670 when used, 1136 and 527 for the reference |
| Source | [SKILL.md](../../skills/accessibility/fe-a11y-testing/SKILL.md), [a11y-testing.md](../../skills/accessibility/fe-a11y-testing/references/a11y-testing.md), [example.md](../../skills/accessibility/fe-a11y-testing/references/example.md) |

## What it tells the agent

- Automatic tests find a part of the problems; "no axe errors" is not "accessible". Say what was tested.
- Run axe on each state: menu open, dialog open, form with errors, dark theme (test/axe-per-state).
- Write the keyboard path of each main task as a test (test/keyboard-walkthrough).
- Find elements by role and name in tests; what the test cannot find that way, a screen reader cannot either.
- Never switch off a rule for the whole project; exclude one element with a reason and a date.
- Test with a real screen reader before you ship a custom widget.
- A finding has: where, what happens to whom, the WCAG criterion, how to fix it, how to check it.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`test/keyboard-walkthrough`](../../rules/test/keyboard-walkthrough/rule.md) | serious | a person | Each main task has one end-to-end test that uses only the keyboard. |
| [`test/axe-per-state`](../../rules/test/axe-per-state/rule.md) | serious | a person | The axe scan runs in each state of a page: menu open, dialog open, form with errors, dark theme. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-a11y-testing
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-a11y-testing/)
