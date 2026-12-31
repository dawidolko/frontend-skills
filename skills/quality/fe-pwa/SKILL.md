---
name: fe-pwa
description: Makes a site installable and dependable offline - web app manifest, icons, service worker strategy, updates without stale pages, an offline page, install and push prompts at the right moment. Use when adding or fixing a manifest, a service worker, Workbox or vite-plugin-pwa, when users see an old version after a release, or when an app must work without a network.
license: MIT
compatibility: Any agent that reads Agent Skills. The audit command needs Node.js 20 or newer.
metadata:
  title: Installable web apps
  area: quality
  lane: A
  requires: pwa
  globs: "**/*.html **/*.jsx **/*.tsx **/*.vue **/*.svelte **/*.astro **/*.css **/*.scss **/manifest*.json **/*.webmanifest **/sw.* **/service-worker.*"
  rules: "tooling/manifest-complete tooling/sw-update tooling/offline-fallback ux/permission-on-gesture"
  version: 1.0.1
---

# Installable web apps

Read `.frontend-skills/profile.json` and `.frontend-skills/lessons.md` first when they exist; a confirmed lesson wins over this skill.

## Rules

- The manifest has a name, `start_url`, `display`, and icons of 192 and 512 pixels, one of them maskable (tooling/manifest-complete).
- Decide the strategy for each kind of request; never "cache everything".
- Pages come from the network first, hashed files from the cache first, private answers from no cache.
- A new version is offered with a button, not forced in the middle of work (tooling/sw-update).
- Without a network there is a page that says what still works (tooling/offline-fallback).
- `sw.js` itself is served with `Cache-Control: no-cache` from the root of the scope.
- Ask for installation and notifications after an action that needs them (ux/permission-on-gesture).
- Leave a way out: a service worker that removes itself and its caches.

## Do this

1. Ask what offline means here: read the last items, fill a form, or only see a friendly page. Most sites need the last one.
2. Write the manifest and link it from every page. Add `apple-touch-icon` for iOS.
3. Use the plugin the stack has (`vite-plugin-pwa`, Serwist, Workbox); a few lines by hand are enough for an offline page.
4. Version the caches, delete old ones in `activate`, and precache only the shell.
5. Show "A new version is ready. Reload", and reload once after the click.
6. Test: offline, slow network, two tabs, an update while a form is half filled.

## Check

- `npx github:dawidolko/frontend-skills audit` reads the linked manifest and names what installation lacks.
- By hand in the browser tools: Application, Manifest and Service workers; then switch to offline and reload each main page.

## References

- [references/pwa.md](references/pwa.md): a complete manifest, a small service worker with strategies, the update dialogue, offline page and data, install prompts on Android and iOS, and how to remove a service worker. Read it when you add or repair one.
- [references/example.md](references/example.md): an app that can be installed, bad and good side by side with the reasons, and a checklist to run. Read it before the first change of this kind.
