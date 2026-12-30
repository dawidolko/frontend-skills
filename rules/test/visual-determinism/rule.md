---
id: test/visual-determinism
title: Screenshots are taken in one fixed environment, with time, data, fonts and motion held still.
severity: moderate
check: manual
applies:
  - project
skill: fe-visual-testing
since: 1.0.0
sources:
  - title: Playwright, Visual comparisons
    url: https://playwright.dev/docs/test-snapshots
  - title: Playwright, Clock
    url: https://playwright.dev/docs/clock
---

## Why

Text is drawn differently on each operating system, and a clock, an avatar service or a running animation changes the picture on its own. A suite that fails without a reason gets its pictures updated without a look.

## Fix

Create and compare the pictures in the same container image, load data from fixtures, fix the date with `page.clock`, wait for `document.fonts.ready`, disable animations and mask what cannot be fixed. Keep the allowed difference small.

## Examples

```js
await page.clock.setFixedTime(new Date('2026-01-15T10:00:00Z'))
await page.goto('/orders')
await page.evaluate(() => document.fonts.ready)
await expect(page).toHaveScreenshot({ animations: 'disabled', mask: [page.getByTestId('map')] })
```
