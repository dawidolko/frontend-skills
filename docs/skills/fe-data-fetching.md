<!-- Written by tools/docs.mjs from skills/frameworks/fe-data-fetching/SKILL.md. Change the skill, not this page. -->

# Data fetching (`fe-data-fetching`)

Loads and changes server data in front-end apps - framework loaders, TanStack Query, SWR, Nuxt useFetch, Angular httpResource - with correct cache keys, one stable client, loading and error states, race-free effects and invalidation after mutations. Use when fetching data in a component, adding a query or mutation, or fixing stale, duplicated or flickering data.

| | |
| --- | --- |
| Area | Frameworks and component libraries |
| Installed when the project has | `react`, `vue`, `svelte`, `angular`, `next`, `nuxt` |
| Loaded for files like | `**/*.js` `**/*.jsx` `**/*.ts` `**/*.tsx` `**/*.vue` `**/*.svelte` |
| Size (estimated tokens) | 76 always, 921 when used, 1768 and 744 for the reference |
| Source | [SKILL.md](../../skills/frameworks/fe-data-fetching/SKILL.md), [data-fetching.md](../../skills/frameworks/fe-data-fetching/references/data-fetching.md), [example.md](../../skills/frameworks/fe-data-fetching/references/example.md) |

## What it tells the agent

- Read server data through the framework loader or a server-state library, not per-component fetch plus loading flags (state/server-state-cache).
- A query key holds every variable its function reads (state/query-key-deps).
- TanStack Query 5 takes one options object: `useQuery({ queryKey, queryFn })` (state/query-object-syntax).
- Create the `QueryClient` once, never in a component body (state/query-client-stable).
- Render pending, error (with retry) and success states; never data only (state/query-error-state).
- Query functions throw on HTTP errors: check `res.ok` (js/fetch-check-ok).
- An effect that fetches into state ignores or aborts stale responses in its cleanup (state/fetch-effect-cleanup).
- After a mutation, invalidate or update every query it changed (state/invalidate-after-mutation).
- Start independent requests together (`Promise.all`, parallel queries), never one after another.
- Pass the `signal` the library gives you to `fetch` so cancelled queries stop.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`state/server-state-cache`](../../rules/state/server-state-cache/rule.md) | moderate | a person | Server data comes from the framework loader or a server-state library, not fetch plus useState and loading flags in each component. |
| [`state/query-key-deps`](../../rules/state/query-key-deps/rule.md) | serious | audit | A TanStack Query key holds every variable its query function reads, so a new id fetches new data instead of showing the old. |
| [`state/query-object-syntax`](../../rules/state/query-object-syntax/rule.md) | serious | audit | TanStack Query 5 hooks take one options object; the v4 positional form useQuery(key, fn) and useMutation(fn) no longer works. |
| [`state/query-client-stable`](../../rules/state/query-client-stable/rule.md) | serious | audit | The QueryClient is created once - in useState(() => new QueryClient()) or a module helper - never in a component's render. |
| [`state/query-error-state`](../../rules/state/query-error-state/rule.md) | moderate | audit | A component that reads a query (TanStack Query, SWR) also reads its error and shows it; it never renders only data. |
| [`state/fetch-effect-cleanup`](../../rules/state/fetch-effect-cleanup/rule.md) | moderate | audit | An effect that fetches into state returns a cleanup that ignores or aborts stale responses. |
| [`state/invalidate-after-mutation`](../../rules/state/invalidate-after-mutation/rule.md) | moderate | a person | After a mutation succeeds, invalidate or update every cached query it changed, so lists and details show the new data. |
| [`js/fetch-check-ok`](../../rules/js/fetch-check-ok/rule.md) | moderate | audit | After fetch, check response.ok (or the status) before reading the body; fetch does not reject on 404 or 500. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-data-fetching
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-data-fetching/)
