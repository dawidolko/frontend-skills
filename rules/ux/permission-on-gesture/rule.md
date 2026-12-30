---
id: ux/permission-on-gesture
title: The page asks for location, notifications or the camera only after the person starts something that needs it.
severity: serious
check: browser
applies:
  - page
lighthouse:
  - geolocation-on-start
  - notification-on-start
skill: fe-onboarding
since: 1.0.0
sources:
  - title: Chrome Developers, Lighthouse, notification permission on page load
    url: https://developer.chrome.com/docs/lighthouse/best-practices/notification-on-start
  - title: Chrome Developers, Lighthouse, geolocation permission on page load
    url: https://developer.chrome.com/docs/lighthouse/best-practices/geolocation-on-start
  - title: web.dev, Permission UX
    url: https://web.dev/articles/push-notifications-permissions-ux
---

## Why

A question that appears before the page did anything for the person is refused, and a refusal is for ever: the browser does not let the page ask again. Several browsers no longer show such a question at all.

## Fix

Put a button in the page that says what the permission is for ("Use my location to find the nearest shop"), ask on its click, and offer the way without it, such as a field for the postcode. When the answer is no, say how it can be changed and carry on.

## Examples

```js
// bad
navigator.geolocation.getCurrentPosition(show)
// good
nearMe.addEventListener('click', () => navigator.geolocation.getCurrentPosition(show, showPostcodeField))
```
