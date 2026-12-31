# Worked example: a test that checks each state, not only the first

The task: "Add accessibility tests for the checkout."

## Bad

```ts e2e/checkout.spec.ts
import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test('the checkout is accessible', async ({ page }) => {
  await page.goto('/checkout')
  const { violations } = await new AxeBuilder({ page }).analyze()
  expect(violations).toEqual([])
})
```

The audit finds nothing here, because no script can judge it. A person or the agent checks `test/axe-per-state`, `test/keyboard-walkthrough`.

## Good

```ts e2e/checkout.spec.ts
import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const problems = async (page) => (await new AxeBuilder({ page }).analyze()).violations

test('the checkout is accessible empty, with errors and with the dialog open', async ({ page }) => {
  await page.goto('/checkout')
  expect(await problems(page)).toEqual([])

  await page.getByRole('button', { name: 'Pay' }).click()
  await expect(page.getByLabel('Card number')).toBeFocused()
  expect(await problems(page)).toEqual([])

  await page.getByRole('button', { name: 'Change address' }).press('Enter')
  await expect(page.getByRole('dialog', { name: 'Address' })).toBeVisible()
  expect(await problems(page)).toEqual([])
  await page.keyboard.press('Escape')
  await expect(page.getByRole('button', { name: 'Change address' })).toBeFocused()
})
```

## Why

- axe sees only what is on the page now. Most problems live in errors, open dialogs and empty lists.
- The test uses roles and names, so it breaks when a button loses its name. That is a second check for free.
- axe cannot tell whether the focus comes back. The last line can.

## Checklist

- [ ] `npx playwright test e2e/checkout.spec.ts` passes, and fails when you delete one label.
- [ ] Each state a person can reach on the page is opened once in a test.
- [ ] One test does the whole task with the keyboard only.
- [ ] Somebody listened to the page with a screen reader once; a clean axe report covers only part of WCAG.
