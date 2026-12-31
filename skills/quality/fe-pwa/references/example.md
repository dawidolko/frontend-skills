# Worked example: an app that can be installed

The task: "Let people install the shift planner."

## Bad

```js
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('fetch', (event) => {
  event.respondWith(caches.match(event.request).then((hit) => hit || fetch(event.request)))
})
```

The audit finds nothing here, because no script can judge it. A person or the agent checks `tooling/sw-update`, `tooling/offline-fallback`.

## Good

```js
const CACHE = 'planner-7'

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(['/offline', '/app.css'])))
})
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((names) => Promise.all(names.filter((n) => n !== CACHE).map((n) => caches.delete(n)))))
})
self.addEventListener('message', (event) => {
  if (event.data === 'update') self.skipWaiting()
})
self.addEventListener('fetch', (event) => {
  if (event.request.mode === 'navigate') event.respondWith(fetch(event.request).catch(() => caches.match('/offline')))
})
```

## Why

- The first version answered from the cache for ever. After a release people kept the old app.
- `skipWaiting` without asking exchanges the files under an open page, and its next script is missing. Here the page shows "A new version is ready" and sends `update` on the click.
- Pages come from the network first; without one there is a page that says so.
- The question to install comes from the browser, or from a button in the menu, never on the first visit.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `tooling/manifest-complete`.
- [ ] Turn the network off: the page says what still works.
- [ ] Publish twice: the second version arrives without clearing the cache by hand.
- [ ] The manifest has a name, a start address, icons of 192 and 512 and one that can be masked.
