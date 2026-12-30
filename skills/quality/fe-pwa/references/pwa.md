# Installable web app reference

Depth for `fe-pwa`. Rule ids in brackets: `frontend-skills explain <id>`.

## Manifest [tooling/manifest-complete]

```json
{
  "id": "/",
  "name": "Trail Shop",
  "short_name": "Trail",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#1d4d3a",
  "icons": [
    { "src": "/icons/192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icons/512.png", "sizes": "512x512", "type": "image/png" },
    { "src": "/icons/512-maskable.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ]
}
```

- `id` stays the same for ever, even when `start_url` changes.
- The maskable icon keeps the drawing within the inner circle of 80 percent.
- `screenshots` make the install dialogue of Chromium richer.

## Strategy per request

| Request | Strategy | Why |
| --- | --- | --- |
| Pages | network first, then cache, then offline page | content must be current |
| Files with a hash in the name | cache first | they never change |
| Pictures | stale while revalidate, with a limit | fast, may be old |
| Public API answers | network first with a time limit | fresh, with a safety net |
| Private or changing requests | network only | nobody else may see them later |

## A small service worker

```js
const VERSION = 'v7'
const SHELL = ['/offline', '/styles/app.css', '/icons/192.png']

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(VERSION).then((cache) => cache.addAll(SHELL)))
})

self.addEventListener('activate', (event) => {
  const old = (keys) => Promise.all(keys.filter((key) => key !== VERSION).map((key) => caches.delete(key)))
  event.waitUntil(caches.keys().then(old))
})

self.addEventListener('fetch', (event) => {
  if (event.request.mode !== 'navigate') return
  event.respondWith(fetch(event.request).catch(() => caches.match('/offline')))
})
```

Files the offline page needs must be in `SHELL`, and need a handler that answers from the cache.

## Update [tooling/sw-update]

```js
const registration = await navigator.serviceWorker.register('/sw.js')
registration.addEventListener('updatefound', () => {
  const next = registration.installing
  next.addEventListener('statechange', () => {
    if (next.state === 'installed' && navigator.serviceWorker.controller) offerReload(() => next.postMessage('skip-waiting'))
  })
})
let reloading = false
navigator.serviceWorker.addEventListener('controllerchange', () => {
  if (reloading) return
  reloading = true
  location.reload()
})
```

In the worker: `self.addEventListener('message', (e) => { if (e.data === 'skip-waiting') self.skipWaiting() })`. Calling `skipWaiting()` without asking gives an open page the files of another version. When `clients.claim()` is used, the first installation also fires `controllerchange`; register the reload only after the click then.

## Offline [tooling/offline-fallback]

- The page says that there is no connection, what still works, and has a "Try again" button.
- Keep typed data in IndexedDB and send it when `online` fires or the app opens again. Background Sync exists only in some browsers.
- `navigator.onLine === true` does not mean that the server answers; a failed request does tell.

## Installing

| System | How |
| --- | --- |
| Chromium | the `beforeinstallprompt` event: keep it, show your own button, call `prompt()` on click |
| iOS and iPadOS | Share, "Add to Home Screen"; explain it in words, there is no event |
| macOS Safari | File, "Add to Dock" |

Hide the hint when `matchMedia('(display-mode: standalone)').matches`. In the installed app offer a way back, because the browser bar is gone. Push on iOS works only for installed apps and needs a click.

## Removing one

```js
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', async () => {
  for (const key of await caches.keys()) await caches.delete(key)
  await self.registration.unregister()
})
```

Serve this under the old address of the worker for as long as old visitors may come back. A deleted file alone does not remove an installed worker.

## Sources

- MDN, Progressive web apps: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps
- MDN, Making PWAs installable: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable
- web.dev, Learn PWA: https://web.dev/learn/pwa
- web.dev, Maskable icons: https://web.dev/articles/maskable-icon
- W3C, Service Workers: https://www.w3.org/TR/service-workers/
