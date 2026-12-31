# Worked example: a picture of every state of a button

The task: "Notice when a style change breaks something else."

## Bad

```ts e2e/button.spec.ts
import { expect, test } from '@playwright/test'

test('looks right', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveScreenshot({ maxDiffPixelRatio: 0.2 })
})
```

The audit finds nothing here, because no script can judge it. A person or the agent checks `test/visual-states`, `test/visual-determinism`.

## Good

```ts e2e/button.spec.ts
import { expect, test } from '@playwright/test'

for (const theme of ['light', 'dark'] as const)
  test(`the button in ${theme}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' })
    await page.goto('/components/button')
    await page.evaluate(() => document.fonts.ready)
    const button = page.getByRole('button', { name: 'Save' })
    await expect(button).toHaveScreenshot(`button-${theme}.png`)
    await button.focus()
    await expect(button).toHaveScreenshot(`button-${theme}-focus.png`)
  })
```

## Why

- A picture of the whole start page changes with every new product. After a week nobody looks at it.
- With 20 % allowed difference a missing button passes.
- Focus, dark mode and disabled break most often, because nobody has them on the screen.
- Fonts, animations and dates have to be still, or the picture differs without a reason.

## Checklist

- [ ] `npx playwright test e2e/button.spec.ts` passes twice in a row without a change.
- [ ] The pictures are made on the same system as in CI.
- [ ] A changed picture is looked at by a person before it becomes the new one.
- [ ] Each state in the list of the component has a picture.
