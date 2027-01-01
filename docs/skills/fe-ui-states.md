<!-- Written by tools/docs.mjs from skills/design/fe-ui-states/SKILL.md. Change the skill, not this page. -->

# Interface states (`fe-ui-states`)

Designs every state of a view, not only the happy one - empty, loading, partial, error, offline, success and destructive actions - with texts that help, skeletons, retries, undo and announcements for screen readers. Use when building a list, a page that loads data, a save or delete action, or when a screen shows a blank area, an endless spinner or "Something went wrong".

| | |
| --- | --- |
| Area | Design and UX |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.html` `**/*.jsx` `**/*.tsx` `**/*.vue` `**/*.svelte` `**/*.astro` |
| Size (estimated tokens) | 81 always, 824 when used, 1655 and 1362 for the reference |
| Source | [SKILL.md](../../skills/design/fe-ui-states/SKILL.md), [example.md](../../skills/design/fe-ui-states/references/example.md), [states.md](../../skills/design/fe-ui-states/references/states.md) |

## What it tells the agent

- Write down the states before the markup: loading, empty, some, many, partial, error, no permission, offline.
- An empty view says why it is empty and offers one next step (ux/empty-state).
- Nothing for the first few hundred milliseconds, then a skeleton in the size of the content; a refresh keeps the old data (ux/loading-state).
- An error says what failed, what was kept and what to do, close to the part that failed (ux/error-recovery).
- Show success on the thing itself; a toast only for what may be missed (ux/success-feedback).
- Undo instead of asking; if you must ask, name the object and put the verb on the button (ux/confirm-destructive).
- No `alert`, `confirm` or `prompt` (js/no-native-dialogs).
- Results that appear without a page load are announced with `role="status"`, urgent errors with `role="alert"` (a11y/status-message-live).
- Progress bars have a name (a11y/progress-name).

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`ux/empty-state`](../../rules/ux/empty-state/rule.md) | moderate | a person | An empty list says why it is empty and offers the next step. |
| [`ux/loading-state`](../../rules/ux/loading-state/rule.md) | moderate | a person | Waiting shows the shape of what comes, keeps the old content when it can, and is announced. |
| [`ux/error-recovery`](../../rules/ux/error-recovery/rule.md) | serious | a person | When something fails, the person reads what happened, what was kept and what to do now. |
| [`ux/success-feedback`](../../rules/ux/success-feedback/rule.md) | moderate | a person | After an action the page shows its result where the person is looking, and what happens next. |
| [`ux/confirm-destructive`](../../rules/ux/confirm-destructive/rule.md) | serious | a person | An action that destroys data can be undone, or asks first and names what will be lost. |
| [`js/no-native-dialogs`](../../rules/js/no-native-dialogs/rule.md) | moderate | audit | The page asks and informs with its own dialog or status message, not with alert, confirm or prompt. |
| [`a11y/status-message-live`](../../rules/a11y/status-message-live/rule.md) | serious | a person | Messages that appear without moving focus (saved, results, errors, progress) are announced through a live region. |
| [`a11y/progress-name`](../../rules/a11y/progress-name/rule.md) | serious | audit | Every progress bar and meter has a name that says what is measured. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-ui-states
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-ui-states/)
