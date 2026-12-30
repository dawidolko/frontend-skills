---
id: tooling/manifest-complete
title: The web app manifest has a name, a start_url, a display mode and icons of 192 and 512 pixels.
severity: moderate
check: static
applies:
  - project
skill: fe-pwa
since: 1.0.0
sources:
  - title: web.dev, Learn PWA, Web app manifest
    url: https://web.dev/learn/pwa/web-app-manifest
  - title: MDN, Making PWAs installable
    url: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable
  - title: W3C, Web Application Manifest
    url: https://www.w3.org/TR/appmanifest/
---

## Why

Chromium offers installation only when these members are present, and it says nothing when one is missing: the install button simply never appears. Without a large icon the splash screen shows a blurred one.

## Fix

Add the missing members. Export the icons from one vector file, and add a separate icon with `"purpose": "maskable"` whose drawing stays inside the inner 80 percent.

## Examples

```json
{
  "name": "Trail Shop",
  "start_url": "/",
  "display": "standalone",
  "icons": [
    { "src": "/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icon-512.png", "sizes": "512x512", "type": "image/png" }
  ]
}
```
