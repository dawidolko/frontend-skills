---
id: test/keyboard-walkthrough
title: Each main task has one end-to-end test that uses only the keyboard.
severity: serious
check: manual
applies:
  - project
wcag:
  - 2.1.1
level: A
skill: fe-a11y-testing
since: 1.0.0
sources:
  - title: Playwright, Keyboard
    url: https://playwright.dev/docs/api/class-keyboard
  - title: WCAG 2.2, Understanding SC 2.1.1 Keyboard
    url: https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html
---

## Why

Automatic scanners read the page at one moment. They cannot notice that Enter does nothing on a menu item, that focus vanished after a dialog closed, or that Tab never reaches the button.

## Fix

Write the test as a person would act: `Tab`, `Enter`, arrows, `Escape`, and assert with `toBeFocused()` where focus is after each step. Cover sign-in, the main form, one dialog and one menu.

## Examples

```js
await page.keyboard.press('Tab')
await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
await page.getByRole('button', { name: 'Filter' }).press('Enter')
await page.keyboard.press('Escape')
await expect(page.getByRole('button', { name: 'Filter' })).toBeFocused()
```
