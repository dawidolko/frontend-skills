<!-- Written by tools/docs.mjs from skills/frameworks/fe-solid/SKILL.md. Change the skill, not this page. -->

# Solid components (`fe-solid`)

Writes and reviews Solid 2 components and moves Solid 1 code forward - signals and memos, props without destructuring, split effects, For and Show, async memos with Loading and Errored, stores, actions, refs and tests with flush. Use when editing a Solid or SolidStart project, when a value does not update, when React habits slip into Solid code, or when upgrading from Solid 1.

| | |
| --- | --- |
| Area | Frameworks and component libraries |
| Installed when the project has | `solid` |
| Loaded for files like | `**/*.jsx` `**/*.tsx` |
| Size (estimated tokens) | 78 always, 847 when used, 443 and 712 and 1077 for the reference |
| Source | [SKILL.md](../../skills/frameworks/fe-solid/SKILL.md), [example.md](../../skills/frameworks/fe-solid/references/example.md), [migrate.md](../../skills/frameworks/fe-solid/references/migrate.md), [solid.md](../../skills/frameworks/fe-solid/references/solid.md) |

## What it tells the agent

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

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`solid/no-destructured-props`](../../rules/solid/no-destructured-props/rule.md) | serious | audit | Solid components read props.name; they never destructure props. |
| [`solid/effect-split`](../../rules/solid/effect-split/rule.md) | serious | audit | In Solid 2 createEffect takes two functions, one that reads and one that acts. |
| [`solid/no-removed-api`](../../rules/solid/no-removed-api/rule.md) | serious | audit | Solid 2 code does not use the imports and attributes that version 2 removed. |
| [`solid/for-over-map`](../../rules/solid/for-over-map/rule.md) | moderate | audit | Lists of a Solid view use For, not map, so unchanged rows keep their DOM nodes. |
| [`solid/native-attributes`](../../rules/solid/native-attributes/rule.md) | moderate | audit | Solid JSX uses the names of HTML: class, for and tabindex, not className, htmlFor and tabIndex. |
| [`solid/async-boundaries`](../../rules/solid/async-boundaries/rule.md) | moderate | a person | Async values in Solid have a Loading boundary near them and an Errored boundary above. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-solid
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-solid/)
