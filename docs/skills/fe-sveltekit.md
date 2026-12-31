<!-- Written by tools/docs.mjs from skills/frameworks/fe-sveltekit/SKILL.md. Change the skill, not this page. -->

# SvelteKit apps (`fe-sveltekit`)

Builds and reviews SvelteKit 3 apps (and Kit 2 projects on the way up) - routes, load functions, form actions with progressive enhancement, page titles, server-only state and rendering options - so pages work before JavaScript, load without waterfalls and never leak data between users. Use when editing src/routes, a load or action, hooks, or SvelteKit config.

| | |
| --- | --- |
| Area | Frameworks and component libraries |
| Installed when the project has | `sveltekit` |
| Loaded for files like | `src/routes/**/*` `src/hooks*.*` `src/app.html` `src/lib/**/*` `vite.config.*` `svelte.config.*` |
| Size (estimated tokens) | 77 always, 1079 when used, 487 and 1637 for the reference |
| Source | [SKILL.md](../../skills/frameworks/fe-sveltekit/SKILL.md), [example.md](../../skills/frameworks/fe-sveltekit/references/example.md), [sveltekit.md](../../skills/frameworks/fe-sveltekit/references/sveltekit.md) |

## What it tells the agent

- Never keep per-request data in module-level variables of server code; use `event.locals`, the return of `load`, a database or a cookie (svelte/kit-shared-server-state).
- Forms post to form actions (`method="POST" action="?/name"`) and add `use:enhance`; never a form that works only through `onsubmit` (svelte/kit-form-actions).
- Every page sets its own `<title>` in `<svelte:head>`, or the layout renders one from page data (svelte/kit-page-title).
- Read `page`, `navigating`, `updated` from `$app/state`, never `$app/stores` (svelte/kit-app-state).
- Start independent requests together; `await parent()` after them; stream slow data as promises (svelte/kit-load-waterfall).
- Use the `fetch` passed to `load`, and check `res.ok` (js/fetch-check-ok).
- Secrets only in server code (`+page.server`, `hooks.server`, `src/lib/server`) through the private env module.
- Assets through imports or `asset()` from `$app/paths`; links through `resolve()` when the app has a base path (js/asset-import).
- `load` is pure: no writes to shared stores or globals.
- Keep `ssr` on; `prerender = true` only where every visitor gets the same page.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`svelte/kit-shared-server-state`](../../rules/svelte/kit-shared-server-state/rule.md) | serious | audit | Server code of a SvelteKit app never keeps per-request data in module-level variables; the module is shared by every user. |
| [`svelte/kit-form-actions`](../../rules/svelte/kit-form-actions/rule.md) | moderate | audit | A SvelteKit form posts to a form action (method and action) and is enhanced with use:enhance, not handled only by onsubmit. |
| [`svelte/kit-page-title`](../../rules/svelte/kit-page-title/rule.md) | serious | audit | Every SvelteKit page sets its own descriptive title in svelte:head, or its layout renders a title from page data. |
| [`svelte/kit-app-state`](../../rules/svelte/kit-app-state/rule.md) | moderate | audit | Read page, navigating and updated from $app/state, not the $app/stores module that SvelteKit 3 removed. |
| [`svelte/kit-load-waterfall`](../../rules/svelte/kit-load-waterfall/rule.md) | moderate | a person | A load function starts independent requests together and awaits parent() only after them, so data does not load in a chain. |
| [`js/asset-import`](../../rules/js/asset-import/rule.md) | moderate | audit | In a bundled project, images, fonts and media in component markup are imported or use the base-path helper, not hard-coded root paths. |
| [`js/fetch-check-ok`](../../rules/js/fetch-check-ok/rule.md) | moderate | audit | After fetch, check response.ok (or the status) before reading the body; fetch does not reject on 404 or 500. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-sveltekit
```

It works together with [`fe-svelte`](fe-svelte.md), [`fe-a11y-forms`](fe-a11y-forms.md).

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-sveltekit/)
