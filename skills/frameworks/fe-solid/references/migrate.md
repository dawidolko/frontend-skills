# Moving to Solid 2

Depth for `fe-solid`. Checked 2026-12-30 with `solid-js` 2.0.

## Changed names [solid/no-removed-api]

| Solid 1 | Solid 2 |
| --- | --- |
| `solid-js/web` | `@solidjs/web` |
| `solid-js/store` | `solid-js` |
| `jsxImportSource: "solid-js"` | `jsxImportSource: "@solidjs/web"` |
| `onMount(fn)` | `onSettled(fn)`, which may return a cleanup |
| `createEffect(fn)` | `createEffect(read, act)` |
| `createResource(source, fetcher)` | `createMemo(() => fetcher(source()))` |
| `resource.loading` | `isPending(() => data())` for reloads, `<Loading>` for the first |
| `Suspense`, `SuspenseList` | `Loading`, `Reveal` |
| `ErrorBoundary` | `Errored` |
| `<Index>` | `<For keyed={false}>` |
| `mergeProps`, `splitProps` | `merge`, `omit` |
| `produce`, path setters | the setter gets a draft |
| `unwrap` | `snapshot` |
| `<Ctx.Provider value>` | `<Ctx value>` |
| `classList={{ on: a() }}` | `class={{ on: a() }}` |
| `use:tooltip={text}` | `ref={tooltip(text)}` |
| `attr:`, `bool:`, `on:` | plain attributes; listeners through a ref |

The router, Kobalte and other libraries need their versions for Solid 2 in the same step.

## Order of work

1. Bring the project to the last 1.x release, with green tests.
2. Update `solid-js`, `@solidjs/web`, the Vite plugin, router, Kobalte and the test library together.
3. Change imports and the TypeScript setting; let the compiler show the removed attributes.
4. Split the effects. Look at each: many are derived values and become memos.
5. Replace resources with async memos and move the boundaries.
6. Add `flush()` in tests where a value is read right after a write.
7. Run the development build and work through its warnings.

## Coming from React

| Habit | In Solid |
| --- | --- |
| Component runs again on each change | runs once; JSX parts update themselves |
| `const { a, b } = props` | `props.a`, `props.b` |
| `useMemo`, `useCallback` for speed | not needed; `createMemo` for expensive or async work |
| Dependency lists | none; reading is subscribing |
| Early `return` for a state | `<Show>` or `<Switch>` |
| `list.map()` with `key` | `<For>` |
| `className`, `htmlFor` | `class`, `for` |
| `useState(value)` returns a value | returns a function: call it |

## Sources

- Solid, Migrating from Solid 1: https://docs.solidjs.com/migration/from-solid-1
- Solid, Coming from React: https://docs.solidjs.com/migration/from-react
- Solid, Data fetching from Solid 1: https://docs.solidjs.com/migration/data-fetching-from-solid-1
