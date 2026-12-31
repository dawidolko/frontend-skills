---
name: fe-ui-states
description: Designs every state of a view, not only the happy one - empty, loading, partial, error, offline, success and destructive actions - with texts that help, skeletons, retries, undo and announcements for screen readers. Use when building a list, a page that loads data, a save or delete action, or when a screen shows a blank area, an endless spinner or "Something went wrong".
license: MIT
compatibility: Any agent that reads Agent Skills. The audit command needs Node.js 20 or newer.
metadata:
  title: Interface states
  area: design
  lane: A
  requires: web
  globs: "**/*.html **/*.jsx **/*.tsx **/*.vue **/*.svelte **/*.astro"
  rules: "ux/empty-state ux/loading-state ux/error-recovery ux/success-feedback ux/confirm-destructive js/no-native-dialogs a11y/status-message-live a11y/progress-name"
  version: 1.1.0
---

# Interface states

Read `.frontend-skills/profile.json` and `.frontend-skills/lessons.md` first when they exist; a confirmed lesson wins over this skill.

## Rules

- Write down the states before the markup: loading, empty, some, many, partial, error, no permission, offline.
- An empty view says why it is empty and offers one next step (ux/empty-state).
- Nothing for the first few hundred milliseconds, then a skeleton in the size of the content; a refresh keeps the old data (ux/loading-state).
- An error says what failed, what was kept and what to do, close to the part that failed (ux/error-recovery).
- Show success on the thing itself; a toast only for what may be missed (ux/success-feedback).
- Undo instead of asking; if you must ask, name the object and put the verb on the button (ux/confirm-destructive).
- No `alert`, `confirm` or `prompt` (js/no-native-dialogs).
- Results that appear without a page load are announced with `role="status"`, urgent errors with `role="alert"` (a11y/status-message-live).
- Progress bars have a name (a11y/progress-name).

## Do this

1. Model the states as one value, so that two cannot be true at once: `{ status: 'loading' | 'error' | 'ready', … }`, or the states of the query library. `frontend-skills search copy empty` gives the parts of the text for each.
2. Write the words for each state first; if you cannot say what the person should do, the state is not designed yet.
3. Build a small component per state (`EmptyState`, `ErrorState`, `Skeleton`) and use it everywhere.
4. Put error boundaries around regions (a panel, a list), not only around the page.
5. Handle the slow and the double case: a second click, an answer that arrives after leaving, a retry that also fails.
6. Make each state reachable on purpose, in stories, test pages or with a query parameter in development, and look at it.

## Check

- `npx github:dawidolko/frontend-skills audit --changed` finds native dialogs, unnamed progress bars and queries whose error is never shown.
- By hand in DevTools: block the request, throttle to "Slow 4G", go offline, return an empty list, delete something and look for the way back.

## References

- [references/states.md](references/states.md): a table of states with words and markup, timing of loaders, skeletons without layout shift, optimistic updates with undo, and offline. Read it when you build a view that loads or changes data.
- [references/example.md](references/example.md): a list of messages in every state, bad and good side by side with the reasons, and a checklist to run. Read it before the first change of this kind.
