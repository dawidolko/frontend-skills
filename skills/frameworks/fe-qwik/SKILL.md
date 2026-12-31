---
name: fe-qwik
description: Writes and reviews Qwik components that start without hydration - signals and stores, dollar functions and what they may capture, tasks, computed async values, route loaders and actions, and the move from version 1 to 2. Use when editing a Qwik or Qwik City project, when a handler or a value fails to serialise, when code runs too early, or when planning the upgrade to @qwik.dev/core.
license: MIT
compatibility: Any agent that reads Agent Skills. The audit command needs Node.js 20 or newer.
metadata:
  title: Qwik components
  area: frameworks
  lane: B
  requires: qwik
  globs: "**/*.jsx **/*.tsx"
  rules: "qwik/dollar-handlers qwik/visible-task qwik/serializable-state"
  version: 1.0.1
---

# Qwik components

Read `.frontend-skills/profile.json` and `.frontend-skills/lessons.md` first when they exist; a confirmed lesson wins over this skill.

## Rules

- The server renders, the browser resumes: no code runs at the start unless a person or a task needs it.
- Handlers and components end in `$` (qwik/dollar-handlers).
- What a `$` function uses from outside must be serialisable: plain data, signals, stores, other `$` functions (qwik/serializable-state).
- Read signals inside JSX or a `$` function; destructuring a store loses the connection.
- Derive with `useComputed$`; do not set one signal from another in a task.
- `useTask$` runs on the server first and then on changes of what `track()` names.
- `useVisibleTask$` is the last resort, for browser-only libraries, with a comment (qwik/visible-task).
- Load page data in `routeLoader$`, change it in `routeAction$` with `zod$`, sent by `<Form>`.
- `preventdefault:click` is an attribute; a handler arrives too late for `event.preventDefault()`.

## Do this

1. Read the package: `@builder.io/qwik` is version 1, `@qwik.dev/core` version 2, a release candidate on 2026-12-30. Do not mix their imports.
2. Decide for each piece of state: signal for one value, store for an object, nothing for constants.
3. Put data for the page into loaders, so that the HTML is complete without a script.
4. Give small `$` functions small captures: the id, not the whole object.
5. Load heavy libraries with `import()` inside the handler that needs them.
6. Look at the network panel: after load nothing but the small loader runs; code comes with the first action.

## Check

- `npx github:dawidolko/frontend-skills audit --changed` finds handlers without `$` and visible tasks without a reason.
- By hand: switch the network to slow, load, click at once. The action happens as soon as its code arrives, once.

## References

- [references/qwik.md](references/qwik.md): state and derived values, dollar functions and serialisation, tasks compared, loaders and actions, the changes of version 2. Read it when you write Qwik code or plan the upgrade.
- [references/example.md](references/example.md): a button that counts, bad and good side by side with the reasons, and a checklist to run. Read it before the first change of this kind.
