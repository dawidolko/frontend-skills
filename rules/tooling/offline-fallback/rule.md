---
id: tooling/offline-fallback
title: An installed app shows its own page when the network is gone, never the browser's error.
severity: moderate
check: manual
applies:
  - project
stack:
  - pwa
skill: fe-pwa
since: 1.0.0
sources:
  - title: web.dev, Learn PWA, Serving
    url: https://web.dev/learn/pwa/serving
  - title: MDN, Offline and background operation
    url: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Offline_and_background_operation
---

## Why

An icon on the home screen promises an app. A dinosaur or a blank screen in a tunnel breaks the promise, and the person cannot even tell whether the last input was saved.

## Fix

Precache one small offline page with its styles, answer a failed navigation with it, and say what still works. Go to the network first for pages, to the cache first for files with a hash in their name, and never cache answers that belong to one signed-in person in a shared cache.

## Examples

```js
self.addEventListener('fetch', (event) => {
  if (event.request.mode === 'navigate') event.respondWith(fetch(event.request).catch(() => caches.match('/offline.html')))
})
```
