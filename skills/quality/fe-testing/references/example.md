# Worked example: a test that survives a new design

The task: "Test that somebody can add a bowl to the basket."

## Bad

```ts e2e/basket.spec.ts
import { expect, test } from '@playwright/test'

test.only('basket', async ({ page }) => {
  await page.goto('/bowl')
  await page.locator('.btn.btn-primary').click()
  await page.waitForTimeout(3000)
  expect(await page.locator('#count').textContent()).toBe('1')
})
```

The audit reports `test/no-focused-tests`, `test/no-fixed-wait`, `test/web-first-assertions`. A person or the agent checks `test/query-by-role`.

## Good

```ts e2e/basket.spec.ts
import { expect, test } from '@playwright/test'

test('a bowl can be added to the basket', async ({ page }) => {
  await page.goto('/bowl')
  await page.getByRole('button', { name: 'Add to the basket' }).click()
  await expect(page.getByRole('link', { name: 'Basket (1)' })).toBeVisible()
  await expect(page.getByRole('status')).toHaveText('The bowl is in your basket.')
})
```

## Why

- `test.only` left in the file switches every other test off, and the result is green.
- Three seconds are too long on a good day and too short on a bad one. `expect(locator)` waits until it is true.
- Classes change with the design. The name of a button changes only when people see another one.
- The test also proves that the button has a name and that the message is announced.

## Checklist

- [ ] `npx playwright test` passes three times in a row.
- [ ] Break the feature on purpose: the test turns red, and its message says what is wrong.
- [ ] Each test prepares its own data and can run alone.
- [ ] What can be tested without a browser is tested without one.
