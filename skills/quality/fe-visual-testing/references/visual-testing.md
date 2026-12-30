# Visual test reference

Depth for `fe-visual-testing`. Checked 2026-12-30 with Playwright 1.66 and Storybook 11.1.

## Playwright

```ts
export default defineConfig({
  expect: { toHaveScreenshot: { maxDiffPixelRatio: 0.001, animations: 'disabled', caret: 'hide' } },
  use: { reducedMotion: 'reduce', locale: 'en-GB', timezoneId: 'UTC' },
  projects: [
    { name: 'phone', use: { viewport: { width: 390, height: 844 } } },
    { name: 'desktop', use: { viewport: { width: 1440, height: 900 } } }
  ]
})
```

```ts
test('orders: empty', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2027-01-15T10:00:00Z'))
  await page.route('**/api/orders', (route) => route.fulfill({ json: [] }))
  await page.goto('/orders')
  await page.evaluate(() => document.fonts.ready)
  await expect(page.getByRole('main')).toHaveScreenshot('orders-empty.png')
})
```

`toHaveScreenshot` takes pictures until two in a row are equal. The names of baselines contain the platform; run the tests in the Playwright container of the same version, so that there is one set.

## Causes of noise [test/visual-determinism]

| Cause | Remedy |
| --- | --- |
| Date, "5 minutes ago" | `page.clock.setFixedTime` |
| Random ids, avatars, order | fixed data, fixed seed |
| Web fonts arrive late | serve them locally, wait for `document.fonts.ready` |
| Animation, video, caret | reduced motion, `animations: 'disabled'`, a poster image |
| Different system fonts and smoothing | one container for baselines and tests |
| Lazy pictures | scroll to them, or load them eagerly in tests |
| Third parties | answer with `page.route` or `mask` |
| Scrollbars | a fixed viewport, `scrollbar-gutter: stable` |

## States to picture [test/visual-states]

| Component | States |
| --- | --- |
| Button | rest, hover, focus, disabled, loading, long text |
| Field | empty, filled, focus, error with text, disabled |
| List or table | 0, 1 and many rows, long values, loading, error |
| Dialog | open on phone and desktop, long content |
| Page | light, dark, 390 and 1440 pixels, one long language |

Not every combination: the list above in the default theme, plus one full page per theme.

## Storybook

Each story is a state. The visual test add-on compares stories in a hosted service with its own limits and prices; without it, Playwright can visit `iframe.html?id=<story>&viewMode=story` for every entry of `index.json`.

## Review

1. Open expected, actual and diff side by side.
2. One wanted change usually touches a family of pictures. An outsider in that family is the bug.
3. Update by file or title: `npx playwright test orders --update-snapshots`.
4. Write in the pull request what changed and why.

## Sources

- Playwright, Visual comparisons: https://playwright.dev/docs/test-snapshots
- Playwright, Clock: https://playwright.dev/docs/clock
- Playwright, Docker: https://playwright.dev/docs/docker
- Storybook, Visual tests: https://storybook.js.org/docs/writing-tests/visual-testing
