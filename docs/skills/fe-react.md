<!-- Written by tools/docs.mjs from skills/frameworks/fe-react/SKILL.md. Change the skill, not this page. -->

# React components (`fe-react`)

Writes and reviews React 19 components (also inside Next.js, Vite or React Router apps) - keys, state, effects, events, refs, forms with actions, memoization and React Compiler - so they stay correct, accessible and fast. Use when creating or editing a .jsx or .tsx component or hook, fixing a re-render or stale-state bug, or when asked "review this React code".

| | |
| --- | --- |
| Area | Frameworks and component libraries |
| Installed when the project has | `react` |
| Loaded for files like | `**/*.jsx` `**/*.tsx` |
| Size (estimated tokens) | 83 always, 840 when used, 488 and 1070 for the reference |
| Source | [SKILL.md](../../skills/frameworks/fe-react/SKILL.md), [example.md](../../skills/frameworks/fe-react/references/example.md), [react.md](../../skills/frameworks/fe-react/references/react.md) |

## What it tells the agent

- Keys come from the data (`key={item.id}`), never the array index for lists that change (react/no-array-index-key).
- Compute derived values during render; an effect only synchronises with something outside React (react/no-derived-state-effect).
- Declare components at module level; never define a component inside another (react/no-nested-component).
- Keep state minimal and close to where it is used; lift it only as far as the nearest shared parent.
- Handle user actions in event handlers, not in effects that watch state.
- Every effect that subscribes, listens or starts a timer returns a cleanup.
- Interactive elements are `<button>` and `<a>`, not `div` with `onClick` (a11y/no-click-on-static); every `<img>` has `alt` (a11y/img-alt).
- Never mutate state or props; never call hooks conditionally; never read `ref.current` during render.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`react/no-array-index-key`](../../rules/react/no-array-index-key/rule.md) | moderate | audit | A list item's key comes from the data (an id), not from the array index. |
| [`react/no-derived-state-effect`](../../rules/react/no-derived-state-effect/rule.md) | moderate | a person | Values computed from props or state are calculated during render, not copied into state by an effect. |
| [`react/no-nested-component`](../../rules/react/no-nested-component/rule.md) | serious | a person | Components are declared at module level, never inside another component's body. |
| [`a11y/no-click-on-static`](../../rules/a11y/no-click-on-static/rule.md) | serious | audit | A click handler belongs on a button or link; a static element with one also needs a role, tabindex and a key handler. |
| [`a11y/img-alt`](../../rules/a11y/img-alt/rule.md) | critical | audit | Every img and area element has an alt attribute; a decorative image has alt="". |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-react
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-react/)
