<!-- Written by tools/docs.mjs from skills/frameworks/fe-vue/SKILL.md. Change the skill, not this page. -->

# Vue components (`fe-vue`)

Writes and reviews Vue 3.5 single-file components with script setup and the Composition API - keyed lists, props and emits, refs and reactive, pure computeds, watchers with cleanup, navigation links - so they stay reactive, correct and accessible. Use when creating or editing a .vue file or a composable, fixing a value that does not update, or when asked to review Vue code.

| | |
| --- | --- |
| Area | Frameworks and component libraries |
| Installed when the project has | `vue`, `nuxt` |
| Loaded for files like | `**/*.vue` `src/composables/**/*.ts` `src/composables/**/*.js` |
| Size (estimated tokens) | 81 always, 1117 when used, 522 and 1926 for the reference |
| Source | [SKILL.md](../../skills/frameworks/fe-vue/SKILL.md), [example.md](../../skills/frameworks/fe-vue/references/example.md), [vue.md](../../skills/frameworks/fe-vue/references/vue.md) |

## What it tells the agent

- Key every `v-for` with an id from the item (vue/require-v-for-key), never the loop index for a list that changes (vue/no-index-key).
- Never put `v-if` and `v-for` on one element; loop over a computed list (vue/no-v-if-with-v-for).
- Never change a prop; emit, use `defineModel()`, or copy to local state (vue/no-mutating-props).
- In script code read refs and computeds through `.value` (vue/ref-value-in-script).
- Never destructure or reassign a `reactive()` object; use `ref`, `toRefs` or `Object.assign` (vue/no-reactivity-loss).
- Computed getters only derive: no async, requests or writes (vue/computed-pure).
- Type props (`defineProps<{...}>()` or objects with `type`), never a bare name array (vue/detailed-props).
- Name components with two or more words (vue/multi-word-names).
- Navigate with `RouterLink`/`NuxtLink`, not a button that calls `router.push` (vue/link-for-navigation).
- Clicks go on `<button>` or links (a11y/no-click-on-static); every field has a label (a11y/input-label).
- Register composables, `watch` and lifecycle hooks synchronously in setup; clean up what a watcher or `onMounted` starts.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`vue/require-v-for-key`](../../rules/vue/require-v-for-key/rule.md) | moderate | audit | Every v-for gives its items a :key from the data; on a template v-for the key goes on the template tag. |
| [`vue/no-index-key`](../../rules/vue/no-index-key/rule.md) | moderate | audit | A v-for key comes from the item's data, not from the loop index, when the list can change. |
| [`vue/no-v-if-with-v-for`](../../rules/vue/no-v-if-with-v-for/rule.md) | moderate | audit | Never put v-if and v-for on the same element; filter in a computed list or move v-if to a wrapper. |
| [`vue/no-mutating-props`](../../rules/vue/no-mutating-props/rule.md) | moderate | audit | A component never changes its props (or objects and arrays inside them); it emits an event or keeps a local copy. |
| [`vue/ref-value-in-script`](../../rules/vue/ref-value-in-script/rule.md) | moderate | audit | In script code, read and compare a ref or computed through .value; the ref object itself is always truthy. |
| [`vue/no-reactivity-loss`](../../rules/vue/no-reactivity-loss/rule.md) | moderate | audit | Never destructure or reassign a reactive() object; use toRefs, a ref, or change its properties. |
| [`vue/computed-pure`](../../rules/vue/computed-pure/rule.md) | moderate | audit | A computed getter only derives a value - no async work, no requests and no changes to other state. |
| [`vue/detailed-props`](../../rules/vue/detailed-props/rule.md) | minor | audit | Declare props with their types (an object with type, or a TypeScript type), not as a bare array of names. |
| [`vue/multi-word-names`](../../rules/vue/multi-word-names/rule.md) | minor | audit | Name components with two or more words (TodoItem, not Item); App, pages and layouts are exempt. |
| [`vue/link-for-navigation`](../../rules/vue/link-for-navigation/rule.md) | moderate | audit | Navigate with RouterLink or NuxtLink, not a button whose click handler only calls router.push or navigateTo. |
| [`a11y/no-click-on-static`](../../rules/a11y/no-click-on-static/rule.md) | serious | audit | A click handler belongs on a button or link; a static element with one also needs a role, tabindex and a key handler. |
| [`a11y/input-label`](../../rules/a11y/input-label/rule.md) | critical | audit | Every form field has a programmatic label (label element, aria-label or aria-labelledby); a placeholder is not a label. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-vue
```

It works together with [`fe-nuxt`](fe-nuxt.md), [`fe-state`](fe-state.md), [`fe-security`](fe-security.md).

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-vue/)
