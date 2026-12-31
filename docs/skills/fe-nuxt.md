<!-- Written by tools/docs.mjs from skills/frameworks/fe-nuxt/SKILL.md. Change the skill, not this page. -->

# Nuxt apps (`fe-nuxt`)

Writes and reviews Nuxt 4 apps - useFetch and useAsyncData vs $fetch, keys, per-request state, server-safe setup, runtime config, route announcements - so pages render on the server without leaks, double requests or hydration errors. Use when editing files in a Nuxt project (app/, pages, composables, nuxt.config), fixing a hydration mismatch, or when asked to review Nuxt code.

| | |
| --- | --- |
| Area | Frameworks and component libraries |
| Installed when the project has | `nuxt` |
| Loaded for files like | `**/*.vue` `app/**/*.ts` `app/**/*.js` `server/**/*.ts` `**/nuxt.config.ts` `**/nuxt.config.js` and more |
| Size (estimated tokens) | 81 always, 1180 when used, 518 and 2024 for the reference |
| Source | [SKILL.md](../../skills/frameworks/fe-nuxt/SKILL.md), [example.md](../../skills/frameworks/fe-nuxt/references/example.md), [nuxt.md](../../skills/frameworks/fe-nuxt/references/nuxt.md) |

## What it tells the agent

- Load initial data with `useFetch`/`useAsyncData`, never a bare `$fetch` at the top of setup (nuxt/no-bare-fetch-in-setup).
- In event handlers use `$fetch`, then `refresh()`; never `useFetch` there (nuxt/fetch-composable-in-handler).
- Give `useAsyncData` in a composable a key built from its inputs (nuxt/async-data-key).
- No `ref`/`reactive` at module scope; `useState('key')` or a Pinia store (nuxt/no-module-scope-state).
- No `window`, `document`, `localStorage` at the top of setup; `onMounted`, `useCookie`, `<ClientOnly>` (nuxt/no-browser-api-in-setup).
- Read config with `useRuntimeConfig()` and test sides with `import.meta.client` (nuxt/runtime-config-not-process-env).
- Never put secrets under `runtimeConfig.public` (nuxt/public-runtime-config).
- Render `<NuxtRouteAnnouncer />` and give each page its own title (nuxt/route-announcer).
- Navigate with `<NuxtLink>` (vue/link-for-navigation); import assets or use `~/assets` (js/asset-import).
- Treat every hydration warning as a bug.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`nuxt/no-bare-fetch-in-setup`](../../rules/nuxt/no-bare-fetch-in-setup/rule.md) | moderate | audit | Load a page's initial data with useFetch or useAsyncData, not a bare $fetch at the top of script setup. |
| [`nuxt/fetch-composable-in-handler`](../../rules/nuxt/fetch-composable-in-handler/rule.md) | moderate | audit | Call useFetch and useAsyncData only in setup, plugins or composables; in event handlers use $fetch. |
| [`nuxt/async-data-key`](../../rules/nuxt/async-data-key/rule.md) | moderate | audit | A composable that wraps useAsyncData passes an explicit, unique key built from its inputs. |
| [`nuxt/no-module-scope-state`](../../rules/nuxt/no-module-scope-state/rule.md) | serious | audit | Never create ref() or reactive() state at module scope in a Nuxt app; use useState or a Pinia store. |
| [`nuxt/no-browser-api-in-setup`](../../rules/nuxt/no-browser-api-in-setup/rule.md) | serious | audit | Never touch window, document, localStorage or navigator at the top of script setup; it also runs on the server. |
| [`nuxt/runtime-config-not-process-env`](../../rules/nuxt/runtime-config-not-process-env/rule.md) | moderate | audit | App code reads configuration with useRuntimeConfig() and tests the side with import.meta.client, not process.env or process.client. |
| [`nuxt/public-runtime-config`](../../rules/nuxt/public-runtime-config/rule.md) | serious | audit | Secrets live in the top level of runtimeConfig, never under runtimeConfig.public, which every page sends to the browser. |
| [`nuxt/route-announcer`](../../rules/nuxt/route-announcer/rule.md) | moderate | audit | The app renders NuxtRouteAnnouncer (in app.vue or a layout) so client-side page changes are announced. |
| [`vue/link-for-navigation`](../../rules/vue/link-for-navigation/rule.md) | moderate | audit | Navigate with RouterLink or NuxtLink, not a button whose click handler only calls router.push or navigateTo. |
| [`js/asset-import`](../../rules/js/asset-import/rule.md) | moderate | audit | In a bundled project, images, fonts and media in component markup are imported or use the base-path helper, not hard-coded root paths. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-nuxt
```

It works together with [`fe-vue`](fe-vue.md).

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-nuxt/)
