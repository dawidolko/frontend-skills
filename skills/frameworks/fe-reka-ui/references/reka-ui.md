# Reka UI reference

Depth for `fe-reka-ui`. Checked 2026-12-30 with Reka UI 2.13 (needs Vue 3.5.22 or newer).

## Structure

```vue
<template>
  <DialogRoot v-model:open="open">
    <DialogTrigger class="button">Rename</DialogTrigger>
    <DialogPortal>
      <DialogOverlay class="overlay" />
      <DialogContent class="dialog">
        <DialogTitle>Rename the folder</DialogTitle>
        <DialogDescription>Links to it keep working.</DialogDescription>
        <DialogClose class="button quiet">Cancel</DialogClose>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>
```

## as and as-child [ui/as-child-single]

| Write | Get |
| --- | --- |
| `<DialogTrigger>` | a `<button>` |
| `<DialogTrigger as="a" href="…">` | another element; its keyboard behaviour is now your work |
| `<DialogTrigger as-child><IconButton /></DialogTrigger>` | your component with the behaviour of the trigger |

A component with several root elements, or with `inheritAttrs: false` and no `v-bind="$attrs"`, loses the behaviour.

## A wrapper [ui/keep-part-structure]

```vue
<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core'
import { DialogContent, DialogOverlay, DialogPortal, useForwardPropsEmits } from 'reka-ui'
import type { DialogContentEmits, DialogContentProps } from 'reka-ui'

const props = defineProps<DialogContentProps & { class?: string }>()
const emit = defineEmits<DialogContentEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emit)
</script>

<template>
  <DialogPortal>
    <DialogOverlay class="overlay" />
    <DialogContent v-bind="forwarded" :class="['dialog', props.class]"><slot /></DialogContent>
  </DialogPortal>
</template>
```

Vue sets a missing boolean prop to `false`. `useForwardPropsEmits` leaves out what the parent did not pass, which `v-bind="props"` would not.

## Choosing from a list

| Need | Part |
| --- | --- |
| Few options, no typing | Select, or a native `<select>` |
| Many options, typing filters | Combobox |
| Free text with suggestions | Autocomplete |
| Always visible list | Listbox |

## Transitions and layers

- Wrap Overlay and Content in `<Transition>`, or animate by `[data-state="closed"]`; the part waits for the end of a CSS animation.
- The variables of floating parts (`--reka-…-available-height`, `--reka-…-trigger-width`) limit the size.
- `#__nuxt { isolation: isolate; }` keeps portals on top.

## Nuxt and SSR

```ts
export default defineNuxtConfig({ modules: ['reka-ui/nuxt'] })
```

A locale or a direction set with `ConfigProvider` must be the same on the server and in the browser.

## From Radix Vue

1. Replace the package `radix-vue` with `reka-ui`, and the prefix of the CSS variables `--radix-` with `--reka-`.
2. Read the migration page for the renamed props and the changed structure of Combobox and the date parts.
3. Test keyboard and forms of every component that changed.

## Sources

- Reka UI, Composition: https://reka-ui.com/docs/guides/composition
- Reka UI, Styling: https://reka-ui.com/docs/guides/styling
- Reka UI, Migration from Radix Vue: https://reka-ui.com/docs/guides/migration
- Reka UI, useForwardPropsEmits: https://reka-ui.com/docs/utilities/use-forward-props-emits
- Vue, Fallthrough attributes: https://vuejs.org/guide/components/attrs.html
