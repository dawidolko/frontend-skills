---
name: fe-solid
description: Writes and reviews Solid 2 components and moves Solid 1 code forward - signals and memos, props without destructuring, split effects, For and Show, async memos with Loading and Errored, stores, actions, refs and tests with flush. Use when editing a Solid or SolidStart project, when a value does not update, when React habits slip into Solid code, or when upgrading from Solid 1.
license: MIT
compatibility: Any agent that reads Agent Skills. The audit command needs Node.js 20 or newer.
metadata:
  title: Solid components
  area: frameworks
  lane: B
  requires: solid
  globs: "**/*.jsx **/*.tsx"
  rules: "solid/no-destructured-props solid/effect-split solid/no-removed-api solid/for-over-map solid/native-attributes solid/async-boundaries"
  version: 1.0.1
---

# Solid components

Read `.frontend-skills/profile.json` and `.frontend-skills/lessons.md` first when they exist; a confirmed lesson wins over this skill.

## Rules

- A component function runs once. Only what JSX, a memo or the first function of an effect reads stays live.
- Read `props.name` where you need it; never destructure props (solid/no-destructured-props).
- Pass values: `value={count()}`, not the accessor.
- Derive with a function or `createMemo`, never by setting a signal in an effect.
- `createEffect(read, act)` takes two functions; `act` may return a cleanup (solid/effect-split).
- Lists use `<For>`, conditions `<Show>` (solid/for-over-map).
- JSX has the names of HTML: `class`, `for`, `tabindex` (solid/native-attributes).
- Async data is a memo that returns a promise, below `<Loading>` and `<Errored>` (solid/async-boundaries).
- Version 2 removed `solid-js/web`, `solid-js/store`, `onMount`, `Suspense`, `use:` and `classList` (solid/no-removed-api).
- State at module level is shared by all requests on a server; create it in a component or a provider.

## Do this

1. Read the version of `solid-js`. The rules here are for version 2; in a version 1 project keep the old API and do not mix.
2. Name the source state (signals, one store), then what follows from it (functions, memos). Effects are only for the world outside: DOM, timers, storage.
3. Write the view with `<Show>`, `<For>`, `<Switch>`. Read signals inside the JSX, not at the top of the component.
4. Load data in a memo, put `<Loading>` near the place, `<Errored>` above, and change data in an `action`.
5. Build forms with real `<form>` elements; in SolidStart with a server action, so that they work without a script.
6. In tests call `flush()` after a write and before the assertion.

## Check

- `npx github:dawidolko/frontend-skills audit --changed` reports destructured props, `map` in views, one-function effects, React attribute names and removed imports.
- By hand: run the development build and read the console; Solid 2 warns about untracked reads and writes in the wrong place.

## References

- [references/solid.md](references/solid.md): what stays reactive, effects, control flow, async data and actions, stores and context, refs and tests. Read it when you write or debug Solid 2 code.
- [references/migrate.md](references/migrate.md): the changes from Solid 1 to 2 as a table, an order of work, and what changes for people who come from React. Read it when you upgrade a project or see a removed API.
- [references/example.md](references/example.md): a greeting that follows its prop, bad and good side by side with the reasons, and a checklist to run. Read it before the first change of this kind.
