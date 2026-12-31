<!-- Written by tools/docs.mjs from skills/quality/fe-pwa/SKILL.md. Change the skill, not this page. -->

# Installable web apps (`fe-pwa`)

Makes a site installable and dependable offline - web app manifest, icons, service worker strategy, updates without stale pages, an offline page, install and push prompts at the right moment. Use when adding or fixing a manifest, a service worker, Workbox or vite-plugin-pwa, when users see an old version after a release, or when an app must work without a network.

| | |
| --- | --- |
| Area | Quality |
| Installed when the project has | `pwa` |
| Loaded for files like | `**/*.html` `**/*.jsx` `**/*.tsx` `**/*.vue` `**/*.svelte` `**/*.astro` and more |
| Size (estimated tokens) | 75 always, 730 when used, 506 and 1243 for the reference |
| Source | [SKILL.md](../../skills/quality/fe-pwa/SKILL.md), [example.md](../../skills/quality/fe-pwa/references/example.md), [pwa.md](../../skills/quality/fe-pwa/references/pwa.md) |

## What it tells the agent

- The manifest has a name, `start_url`, `display`, and icons of 192 and 512 pixels, one of them maskable (tooling/manifest-complete).
- Decide the strategy for each kind of request; never "cache everything".
- Pages come from the network first, hashed files from the cache first, private answers from no cache.
- A new version is offered with a button, not forced in the middle of work (tooling/sw-update).
- Without a network there is a page that says what still works (tooling/offline-fallback).
- `sw.js` itself is served with `Cache-Control: no-cache` from the root of the scope.
- Ask for installation and notifications after an action that needs them (ux/permission-on-gesture).
- Leave a way out: a service worker that removes itself and its caches.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`tooling/manifest-complete`](../../rules/tooling/manifest-complete/rule.md) | moderate | audit | The web app manifest has a name, a start_url, a display mode and icons of 192 and 512 pixels. |
| [`tooling/sw-update`](../../rules/tooling/sw-update/rule.md) | serious | a person | A new version of a service worker reaches people: they are told, or the next visit has it. |
| [`tooling/offline-fallback`](../../rules/tooling/offline-fallback/rule.md) | moderate | a person | An installed app shows its own page when the network is gone, never the browser's error. |
| [`ux/permission-on-gesture`](../../rules/ux/permission-on-gesture/rule.md) | serious | audit --url | The page asks for location, notifications or the camera only after the person starts something that needs it. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-pwa
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-pwa/)
