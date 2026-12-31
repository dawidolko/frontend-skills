<!-- Written by tools/docs.mjs from skills/foundations/fe-javascript/SKILL.md. Change the skill, not this page. -->

# JavaScript in the browser (`fe-javascript`)

Writes and reviews browser JavaScript (plain scripts, modules, framework script blocks) - equality, declarations, async and fetch errors, DOM events, assets through the bundler - so it fails loudly, stays fast and keeps working when moved. Use when writing or editing .js, .mjs, .jsx or a script block, debugging a silent failure or a listener leak, or asked to review JavaScript.

| | |
| --- | --- |
| Area | Foundations |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.js` `**/*.mjs` `**/*.cjs` `**/*.jsx` `**/*.ts` `**/*.tsx` |
| Size (estimated tokens) | 79 always, 1115 when used, 386 and 1903 for the reference |
| Source | [SKILL.md](../../skills/foundations/fe-javascript/SKILL.md), [example.md](../../skills/foundations/fe-javascript/references/example.md), [javascript.md](../../skills/foundations/fe-javascript/references/javascript.md) |

## What it tells the agent

- Compare with `===` and `!==` (js/strict-equality); declare with `const`, or `let` when reassigned, never `var` (js/no-var).
- Never run strings as code: no `eval`, `new Function`, or string timers (js/no-eval); no `document.write` (js/document-write).
- Detect features (`'share' in navigator`, `CSS.supports`), never parse `navigator.userAgent` (js/feature-detect).
- Throw and reject `Error` objects, with `{ cause }` when rethrowing (js/throw-error-objects).
- Check `res.ok` before reading a `fetch` body (js/fetch-check-ok); give requests a `signal` to cancel or time out.
- Never leave a `catch` empty (js/no-empty-catch); await, return or `.catch()` every promise (js/no-floating-promises).
- Attach handlers with `addEventListener` from a module, not `onclick="..."` attributes (js/no-inline-handlers).
- Make `touchstart`, `touchmove` and `wheel` listeners `{ passive: true }` unless they call `preventDefault()` (js/passive-listeners).
- Remove what a view starts (listeners, timers, observers) when it goes away; one `AbortController` signal ends them all (js/listener-cleanup).
- Import images, fonts and media or use the base-path helper; never hard-code `/images/...` in components (js/asset-import).
- Read layout (`getBoundingClientRect`, `offsetWidth`) before writing styles, never alternating in a loop.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`js/strict-equality`](../../rules/js/strict-equality/rule.md) | minor | audit | Compare with === and !==; loose == and != convert types first (x == null as a deliberate null-or-undefined test is the exception). |
| [`js/no-var`](../../rules/js/no-var/rule.md) | minor | audit | Declare variables with const, or let when they are reassigned; never with var. |
| [`js/no-eval`](../../rules/js/no-eval/rule.md) | serious | audit | Never run strings as code - no eval, new Function, or a string as the first argument of setTimeout or setInterval. |
| [`js/document-write`](../../rules/js/document-write/rule.md) | moderate | audit | Never insert content with document.write; create elements or load scripts with the DOM. |
| [`js/feature-detect`](../../rules/js/feature-detect/rule.md) | minor | audit | Test for the feature you need (in, CSS.supports, matchMedia), not the browser name in navigator.userAgent. |
| [`js/throw-error-objects`](../../rules/js/throw-error-objects/rule.md) | minor | audit | Throw and reject with Error objects (or subclasses), never with strings or plain objects. |
| [`js/fetch-check-ok`](../../rules/js/fetch-check-ok/rule.md) | moderate | audit | After fetch, check response.ok (or the status) before reading the body; fetch does not reject on 404 or 500. |
| [`js/no-empty-catch`](../../rules/js/no-empty-catch/rule.md) | moderate | audit | A catch block never swallows an error silently; handle it, report it, or say in a comment why it is safe to ignore. |
| [`js/no-floating-promises`](../../rules/js/no-floating-promises/rule.md) | moderate | a person | Every promise is awaited, returned or given a .catch(); an async call is never left floating. |
| [`js/no-inline-handlers`](../../rules/js/no-inline-handlers/rule.md) | moderate | audit | Attach event handlers from script with addEventListener, not with onclick="..." attributes in HTML. |
| [`js/passive-listeners`](../../rules/js/passive-listeners/rule.md) | moderate | audit | Mark touchstart, touchmove and wheel listeners { passive true } unless the handler really calls preventDefault(). |
| [`js/listener-cleanup`](../../rules/js/listener-cleanup/rule.md) | moderate | a person | Listeners, timers and observers a view starts are removed when it goes away; one AbortController signal can end them all. |
| [`js/asset-import`](../../rules/js/asset-import/rule.md) | moderate | audit | In a bundled project, images, fonts and media in component markup are imported or use the base-path helper, not hard-coded root paths. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-javascript
```

It works together with [`fe-security`](fe-security.md), [`fe-typescript`](fe-typescript.md).

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-javascript/)
