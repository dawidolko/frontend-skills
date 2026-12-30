# Accessibility testing reference

Depth for `fe-a11y-testing`. Checked 2026-12-30 with axe-core 4.14 and Playwright 1.66.

## Who finds what

| Question | Tool | Person |
| --- | --- | --- |
| Is there a name, a label, a valid role? | yes | |
| Is the name understandable? | | yes |
| Is the contrast of plain text high enough? | yes | text on pictures |
| Can everything be done with the keyboard? | your own tests | yes |
| Is the order sensible, is the focus visible? | partly | yes |
| Is a change announced? | partly | with a screen reader |
| Is the alternative text right? | | yes |

## axe in the browser [test/axe-per-state]

```ts
import AxeBuilder from '@axe-core/playwright'

const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']
export async function expectAccessible(page: Page, state: string) {
  const { violations } = await new AxeBuilder({ page }).withTags(tags).analyze()
  expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`), state).toEqual([])
}

test('checkout', async ({ page }) => {
  await page.goto('/checkout')
  await expectAccessible(page, 'empty form')
  await page.getByRole('button', { name: 'Continue to payment' }).click()
  await expectAccessible(page, 'form with errors')
})
```

Look at `incomplete` in the results as well: these are the places where axe asks for a person. Test after animations have ended; half transparent text fails the contrast check for no reason.

## axe in component tests

`vitest-axe`, `jest-axe` and the Storybook accessibility add-on run the same engine. In jsdom there is no layout, so contrast and size are not tested: keep the browser test.

## Keyboard as a test [test/keyboard-walkthrough]

```ts
test('delete an order with the keyboard', async ({ page }) => {
  await page.goto('/orders')
  const trigger = page.getByRole('button', { name: 'Delete order 4821' })
  await trigger.focus()
  await page.keyboard.press('Enter')
  const dialog = page.getByRole('dialog', { name: 'Delete order 4821?' })
  await expect(dialog).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
})
```

## Manual routine

1. **Keyboard**: put the mouse away. Tab through, use Enter, Space, arrows, Escape. Is the focus always visible and never lost or trapped?
2. **Zoom**: 200 percent, then 400 percent at 1280 pixels width. No sideways scrolling, nothing covered.
3. **Text spacing**: apply the values of WCAG 1.4.12; nothing is cut.
4. **Colours**: greyscale, dark theme, forced colours.
5. **Motion**: with reduced motion switched on nothing slides or zooms.
6. **Screen reader**: read the headings list, then do the task.

| | VoiceOver (macOS) | NVDA (Windows) |
| --- | --- | --- |
| Start | Cmd+F5 | Ctrl+Alt+N |
| Next heading | VO+Cmd+H | H |
| Lists of elements | VO+U | NVDA+F7 |
| Read on | VO+A | NVDA+Down |
| Next cell of a table | VO+arrows | Ctrl+Alt+arrows |

VO is Ctrl+Option. Pairs that people use: NVDA with Chrome or Firefox, JAWS with Chrome, VoiceOver with Safari, TalkBack with Chrome.

## A finding

```text
Where:    /orders, button in each row (OrderRow.tsx:41)
Problem:  the button has only an icon. A screen reader says "button", 20 times.
WCAG:     4.1.2 Name, Role, Value (A)
Fix:      aria-label={`Delete order ${id}`}
Check:    getByRole('button', { name: 'Delete order 4821' })
```

Rank by effect: does it stop a task, slow it down, or annoy? One person who cannot pay outweighs twenty redundant alternative texts.

## Sources

- W3C WAI, Evaluating Web Accessibility: https://www.w3.org/WAI/test-evaluate/
- W3C WAI, Easy checks: https://www.w3.org/WAI/test-evaluate/easy-checks/
- Playwright, Accessibility testing: https://playwright.dev/docs/accessibility-testing
- axe-core rules: https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md
- WCAG 2.2, Understanding SC 1.4.12: https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html
