---
id: tooling/sw-update
title: "A new version of a service worker reaches people: they are told, or the next visit has it."
severity: serious
check: manual
applies:
  - project
stack:
  - pwa
skill: fe-pwa
since: 1.0.0
sources:
  - title: web.dev, Learn PWA, Update
    url: https://web.dev/learn/pwa/update
  - title: MDN, Using Service Workers, updating
    url: https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers
---

## Why

The old worker keeps serving the old files until the last tab closes, which on a phone may be never. People then report bugs that were fixed weeks ago, and a deploy that removed old chunks breaks their open page.

## Fix

Serve the worker file with `Cache-Control: no-cache`, listen for `updatefound`, and show "New version, reload" that posts `SKIP_WAITING` and reloads once on `controllerchange`. Do not call `skipWaiting()` on its own in an app with lazy chunks. Keep old hashed files on the server for a while.

## Examples

```js
const reg = await navigator.serviceWorker.register('/sw.js')
reg.addEventListener('updatefound', () => {
  const next = reg.installing
  next.addEventListener('statechange', () => {
    if (next.state === 'installed' && navigator.serviceWorker.controller) showUpdateBar(() => next.postMessage('SKIP_WAITING'))
  })
})
```
