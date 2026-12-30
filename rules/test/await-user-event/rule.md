---
id: test/await-user-event
title: Every user-event call in a test is awaited.
severity: serious
check: static
applies:
  - jsx
stack:
  - testing-library
skill: fe-testing
since: 1.0.0
sources:
  - title: Testing Library, user-event, introduction
    url: https://testing-library.com/docs/user-event/intro
  - title: Testing Library, user-event, pointer
    url: https://testing-library.com/docs/user-event/pointer
---

## Why

Since version 14 every method returns a promise. Without `await` the assertion runs before the click, so the test passes for the wrong reason or fails now and then, and React warns about an update outside `act`.

## Fix

Make the test function `async` and put `await` in front of each `user.click()`, `user.type()` and `user.keyboard()`.

## Examples

```jsx
// bad
user.click(screen.getByRole('button', { name: 'Save' }))
// good
await user.click(screen.getByRole('button', { name: 'Save' }))
```
