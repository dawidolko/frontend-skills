<!-- Written by tools/docs.mjs from skills/frameworks/fe-svelte/SKILL.md. Change the skill, not this page. -->

# Svelte components (`fe-svelte`)

Writes and reviews Svelte 5 components in runes mode - $state, $derived, $effect, $props, snippets, event attributes, keyed each blocks - and moves Svelte 4 syntax forward, so components stay reactive, correct and accessible. Use when creating or editing a .svelte or .svelte.js file, fixing a value that does not update, or asked to review Svelte code.

| | |
| --- | --- |
| Area | Frameworks and component libraries |
| Installed when the project has | `svelte` |
| Loaded for files like | `**/*.svelte` `**/*.svelte.js` `**/*.svelte.ts` |
| Size (estimated tokens) | 77 always, 1008 when used, 514 and 1544 for the reference |
| Source | [SKILL.md](../../skills/frameworks/fe-svelte/SKILL.md), [example.md](../../skills/frameworks/fe-svelte/references/example.md), [svelte.md](../../skills/frameworks/fe-svelte/references/svelte.md) |

## What it tells the agent

- Write runes mode: `$props`, `$state`, `$derived`, `onclick`, snippets; no `export let`, `$:`, `on:click` or `<slot>` (svelte/no-legacy-syntax).
- Compute values with `$derived`, never by assigning state inside `$effect` (svelte/derived-not-effect).
- A top-level value that reads a prop is a `$derived`; a plain `const` keeps the first value (svelte/props-derived).
- Key each block that holds inputs, bindings, components or transitions by a unique id, never the index (svelte/each-key).
- Window and document events go on `<svelte:window>` and `<svelte:document>` (svelte/window-events); other listeners are removed on teardown (js/listener-cleanup).
- Use `$state` only for values that drive the UI; `$state.raw` for large data that is only replaced.
- Interactive elements are `<button>` and `<a>`, never `div` with `onclick` (a11y/no-click-on-static); every `<img>` has `alt` (a11y/img-alt).
- Fix every `a11y_*` compiler warning; silence one only with `<!-- svelte-ignore code -->` and a reason next to it.
- Never pass untrusted strings to `{@html}`; see `fe-security`.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`svelte/no-legacy-syntax`](../../rules/svelte/no-legacy-syntax/rule.md) | minor | audit | New Svelte 5 code uses runes and the new syntax, not export let, $:, on:event, slot or svelte:component. |
| [`svelte/derived-not-effect`](../../rules/svelte/derived-not-effect/rule.md) | moderate | audit | A value computed from state is a $derived, not a $state that an $effect keeps in sync. |
| [`svelte/props-derived`](../../rules/svelte/props-derived/rule.md) | moderate | audit | A top-level value computed from props is a $derived; a plain let or const keeps only the first value. |
| [`svelte/each-key`](../../rules/svelte/each-key/rule.md) | moderate | audit | An each block whose items hold state (inputs, bindings, components, transitions) is keyed by a unique id, never by the index. |
| [`svelte/window-events`](../../rules/svelte/window-events/rule.md) | minor | audit | Listen to window and document events with svelte:window and svelte:document, not addEventListener in $effect or onMount. |
| [`a11y/no-click-on-static`](../../rules/a11y/no-click-on-static/rule.md) | serious | audit | A click handler belongs on a button or link; a static element with one also needs a role, tabindex and a key handler. |
| [`a11y/img-alt`](../../rules/a11y/img-alt/rule.md) | critical | audit | Every img and area element has an alt attribute; a decorative image has alt="". |
| [`js/listener-cleanup`](../../rules/js/listener-cleanup/rule.md) | moderate | a person | Listeners, timers and observers a view starts are removed when it goes away; one AbortController signal can end them all. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-svelte
```

It works together with [`fe-security`](fe-security.md).

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-svelte/)
