# Worked example: the smallest repair

The task: "Fix the finding `a11y/focus-visible` in the menu."

## Bad

```css
.menu a { outline: none; }
/* fs-ignore a11y/focus-visible */
.menu button:focus { outline: none; }
```

The audit finds nothing here, because no script can judge it. A person or the agent checks `tooling/ignore-with-reason`.

## Good

```css
.menu a:focus-visible,
.menu button:focus-visible { outline: 2px solid var(--focus, #005e55); outline-offset: 2px; }
```

## Why

- The finding was made silent instead of repaired. Whoever uses the keyboard still sees nothing.
- An `fs-ignore` is allowed when the rule is wrong for this place, and the reason stands beside it.
- The repair uses the token of the project, and touches two lines. The rest of the file stays as it was.
- The same mistake is often in more places. Search for `outline: none` before you say that it is done.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills explain a11y/focus-visible` was read before the change.
- [ ] `npx github:dawidolko/frontend-skills audit --changed` no longer reports it, and reports nothing new.
- [ ] The difference holds only what the finding asked for.
- [ ] The page was looked at: Tab through the menu and see the line.
