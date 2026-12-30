---
id: test/axe-per-state
title: "The axe scan runs in each state of a page: menu open, dialog open, form with errors, dark theme."
severity: serious
check: manual
applies:
  - project
skill: fe-a11y-testing
since: 1.0.0
sources:
  - title: Playwright, Accessibility testing
    url: https://playwright.dev/docs/accessibility-testing
  - title: Deque, axe-core rule descriptions
    url: https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md
---

## Why

The scanner sees only what is rendered. A page scanned right after loading passes, while the dialog has no name, the error text has too little contrast and the menu lacks its roles.

## Fix

Drive the page into the state first, wait until it is visible, then scan. Limit the scan to the part that changed when the page is large, and fail on any violation.

## Examples

```js
await page.getByRole('button', { name: 'Add address' }).click()
await page.getByRole('dialog').waitFor()
const { violations } = await new AxeBuilder({ page }).include('[role="dialog"], dialog').analyze()
expect(violations).toEqual([])
```
