<!-- Written by tools/docs.mjs from skills/quality/fe-testing/SKILL.md. Change the skill, not this page. -->

# Front-end testing (`fe-testing`)

Writes reliable front-end tests with the project's own runner - unit and component tests with Vitest or Jest and Testing Library queries by role, end-to-end tests with Playwright 1.65 or Cypress, network mocking, accessibility scans with axe-core, without flakes. Use when adding or fixing tests, a flaky test or CI test setup, or when asked "test this component" or "write an e2e test".

| | |
| --- | --- |
| Area | Quality |
| Installed when the project has | `vitest`, `jest`, `playwright`, `cypress`, `testing-library` |
| Loaded for files like | `**/*.test.*` `**/*.spec.*` `**/__tests__/**` `**/e2e/**` `**/tests/**` `**/cypress/**` and more |
| Size (estimated tokens) | 91 always, 1001 when used, 436 and 1636 for the reference |
| Source | [SKILL.md](../../skills/quality/fe-testing/SKILL.md), [example.md](../../skills/quality/fe-testing/references/example.md), [testing.md](../../skills/quality/fe-testing/references/testing.md) |

## What it tells the agent

- Run tests through the project's own script and runner (`npm test`, `pnpm test:e2e`); never install a second runner.
- Never commit `.only`, `fit` or `fdescribe`; make CI refuse them (test/no-focused-tests).
- Wait for conditions, never for time: no `waitForTimeout`, `cy.wait(ms)` or sleeps (test/no-fixed-wait).
- In Playwright, assert with web-first matchers: `await expect(locator).toBeVisible()` (test/web-first-assertions).
- Find elements by role and name first, then label and text; test ids last (test/query-by-role).
- Scan key pages and states with axe-core and the WCAG tags you target; automated checks find only part of the problems (test/axe-in-e2e).
- Await every async call: `findBy*`, `user.*`, Playwright actions and assertions.
- Each test sets up its own state and passes alone; reset in `beforeEach`, not `afterEach`.
- Mock HTTP at the network boundary (MSW, `page.route`, `cy.intercept`); never hit third-party services.
- Every test asserts something a user would notice; no tests of implementation details.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`test/no-focused-tests`](../../rules/test/no-focused-tests/rule.md) | serious | audit | No focused tests (.only, fit, fdescribe) are committed; they silently skip the rest of the suite. |
| [`test/no-fixed-wait`](../../rules/test/no-fixed-wait/rule.md) | moderate | audit | Tests wait for conditions, never for a fixed time (no waitForTimeout, cy.wait(ms) or setTimeout sleeps). |
| [`test/web-first-assertions`](../../rules/test/web-first-assertions/rule.md) | moderate | audit | Playwright tests assert with auto-retrying web-first matchers (toBeVisible, toHaveText), not on values read once. |
| [`test/query-by-role`](../../rules/test/query-by-role/rule.md) | minor | a person | Tests find elements the way users do - getByRole with a name first, then label and text; test ids only as a last resort. |
| [`test/axe-in-e2e`](../../rules/test/axe-in-e2e/rule.md) | moderate | a person | End-to-end tests run an axe scan with the WCAG tags you target on each key page and state, and fail on violations. |
| [`test/await-user-event`](../../rules/test/await-user-event/rule.md) | serious | audit | Every user-event call in a test is awaited. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-testing
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-testing/)
