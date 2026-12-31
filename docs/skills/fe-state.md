<!-- Written by tools/docs.mjs from skills/frameworks/fe-state/SKILL.md. Change the skill, not this page. -->

# State and stores (`fe-state`)

Decides where front-end state lives and writes stores that stay correct - component state, URL, context, Pinia, Zustand, Redux Toolkit, Svelte runes, Angular signals - with stable selectors and no server data copied into stores. Use when adding or reviewing a store, a selector or shared state, fixing stale or looping UI, or asked where some state should go.

| | |
| --- | --- |
| Area | Frameworks and component libraries |
| Installed when the project has | `react`, `vue`, `svelte`, `angular` |
| Loaded for files like | `**/*.js` `**/*.jsx` `**/*.ts` `**/*.tsx` `**/*.vue` `**/*.svelte` |
| Size (estimated tokens) | 71 always, 932 when used, 433 and 1490 for the reference |
| Source | [SKILL.md](../../skills/frameworks/fe-state/SKILL.md), [example.md](../../skills/frameworks/fe-state/references/example.md), [state.md](../../skills/frameworks/fe-state/references/state.md) |

## What it tells the agent

- Put each value in the narrowest home: derived (computed in render), component, URL, shared parent, context, store; a store only for client state many distant parts share.
- Never copy server data into a store; use the framework loader or a query cache (state/no-server-state-in-store).
- Filters, sort, page, tab and search live in the URL (state/url-state).
- Selectors return existing values, never a new object or array per call; use `useShallow` or `shallowEqual` (state/selector-stable-result).
- In Redux Toolkit or Immer reducers, mutate the draft or return a new state, never both (state/immer-mutate-or-return).
- Use `configureStore` and `createSlice`, not `createStore` (state/redux-toolkit).
- Take Pinia state and getters out with `storeToRefs()`; destructure only actions (state/pinia-store-to-refs).
- Update state immutably outside Immer: new arrays and objects, `signal.update()`, never `push` on a value a framework compares by reference.
- Never keep per-user state in module-level variables of server-rendered code; create stores per request (Pinia, `useState` in Nuxt, context in SvelteKit).

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`state/selector-stable-result`](../../rules/state/selector-stable-result/rule.md) | serious | audit | A store selector returns existing values, not a new object or array on every call; pick fields one by one or use useShallow or shallowEqual. |
| [`state/immer-mutate-or-return`](../../rules/state/immer-mutate-or-return/rule.md) | serious | audit | A Redux Toolkit or Immer reducer either mutates the draft or returns a new state, never both; no arrow that returns a mutation. |
| [`state/pinia-store-to-refs`](../../rules/state/pinia-store-to-refs/rule.md) | serious | audit | State and getters taken out of a Pinia store go through storeToRefs(); plain destructuring freezes them at their first value. |
| [`state/redux-toolkit`](../../rules/state/redux-toolkit/rule.md) | minor | audit | New and maintained Redux code uses Redux Toolkit's configureStore and createSlice, not the legacy createStore. |
| [`state/no-server-state-in-store`](../../rules/state/no-server-state-in-store/rule.md) | moderate | a person | Data fetched from a server lives in the framework's loader or a server-state cache, not copied into a client store. |
| [`state/url-state`](../../rules/state/url-state/rule.md) | minor | a person | State a person would share, bookmark or restore with Back (filters, sort, page, selected tab, search) lives in the URL. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-state
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-state/)
