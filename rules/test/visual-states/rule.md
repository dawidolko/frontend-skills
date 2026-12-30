---
id: test/visual-states
title: Visual tests cover the states of a component, not only its default look.
severity: moderate
check: manual
applies:
  - project
skill: fe-visual-testing
since: 1.0.0
sources:
  - title: Storybook, Visual tests
    url: https://storybook.js.org/docs/writing-tests/visual-testing
  - title: Playwright, Visual comparisons
    url: https://playwright.dev/docs/test-snapshots
---

## Why

The default state is what everyone looks at while working, so it rarely breaks unseen. Focus rings, error texts, empty lists, long names and the dark theme break, and nobody opens them.

## Fix

Give each state a story or a test page, and take one picture per state: default, focus, error, disabled, loading, empty, long content, narrow width, dark theme, right-to-left when the product has it.

## Examples

```js
for (const state of ['default', 'focus', 'error', 'loading', 'long-text'])
  test(`field ${state}`, async ({ page }) => {
    await page.goto(`/iframe.html?id=field--${state}`)
    await expect(page.locator('#storybook-root')).toHaveScreenshot(`field-${state}.png`)
  })
```
