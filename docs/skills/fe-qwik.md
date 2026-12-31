<!-- Written by tools/docs.mjs from skills/frameworks/fe-qwik/SKILL.md. Change the skill, not this page. -->

# Qwik components (`fe-qwik`)

Writes and reviews Qwik components that start without hydration - signals and stores, dollar functions and what they may capture, tasks, computed async values, route loaders and actions, and the move from version 1 to 2. Use when editing a Qwik or Qwik City project, when a handler or a value fails to serialise, when code runs too early, or when planning the upgrade to @qwik.dev/core.

| | |
| --- | --- |
| Area | Frameworks and component libraries |
| Installed when the project has | `qwik` |
| Loaded for files like | `**/*.jsx` `**/*.tsx` |
| Size (estimated tokens) | 82 always, 716 when used, 411 and 974 for the reference |
| Source | [SKILL.md](../../skills/frameworks/fe-qwik/SKILL.md), [example.md](../../skills/frameworks/fe-qwik/references/example.md), [qwik.md](../../skills/frameworks/fe-qwik/references/qwik.md) |

## What it tells the agent

- The server renders, the browser resumes: no code runs at the start unless a person or a task needs it.
- Handlers and components end in `$` (qwik/dollar-handlers).
- What a `$` function uses from outside must be serialisable: plain data, signals, stores, other `$` functions (qwik/serializable-state).
- Read signals inside JSX or a `$` function; destructuring a store loses the connection.
- Derive with `useComputed$`; do not set one signal from another in a task.
- `useTask$` runs on the server first and then on changes of what `track()` names.
- `useVisibleTask$` is the last resort, for browser-only libraries, with a comment (qwik/visible-task).
- Load page data in `routeLoader$`, change it in `routeAction$` with `zod$`, sent by `<Form>`.
- `preventdefault:click` is an attribute; a handler arrives too late for `event.preventDefault()`.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`qwik/dollar-handlers`](../../rules/qwik/dollar-handlers/rule.md) | serious | audit | Event handlers of Qwik elements end in a dollar sign, as in onClick$. |
| [`qwik/visible-task`](../../rules/qwik/visible-task/rule.md) | minor | audit | useVisibleTask$ is the last resort, with a comment that says why. |
| [`qwik/serializable-state`](../../rules/qwik/serializable-state/rule.md) | serious | a person | State and values that a dollar function closes over can be serialised. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-qwik
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-qwik/)
