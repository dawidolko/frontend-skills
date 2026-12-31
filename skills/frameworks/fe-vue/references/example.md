# Worked example: a list with a filter and a field

The task: "Show the products with a search field; the parent keeps the text."

## Bad

```vue
<script setup>
const props = defineProps(['products', 'search'])
const { search } = props
let shown = props.products.filter((p) => p.name.includes(search))
</script>

<template>
  <input v-model="props.search" placeholder="Search">
  <ul>
    <li v-for="(p, i) in products" v-if="p.name.includes(search)" :key="i">{{ p.name }}</li>
  </ul>
</template>
```

The audit reports `a11y/input-label`, `vue/no-index-key`, `vue/no-v-if-with-v-for`, `vue/detailed-props`.

## Good

```vue
<script setup>
import { computed } from 'vue'

const props = defineProps({ products: { type: Array, required: true } })
const search = defineModel({ type: String, default: '' })
const shown = computed(() => props.products.filter((p) => p.name.includes(search.value)))
</script>

<template>
  <label for="product-search">Search the products</label>
  <input id="product-search" v-model="search" type="search">
  <ul>
    <li v-for="p in shown" :key="p.id">{{ p.name }}</li>
  </ul>
  <p v-if="shown.length === 0">No product has "{{ search }}" in its name.</p>
</template>
```

## Why

- A prop belongs to the parent. `defineModel` tells the parent about the new text instead of writing into it.
- `shown` was calculated once, when the component was made. `computed` follows both the list and the text.
- `v-if` on the element with `v-for` runs before the loop and does not know `p`. The filter belongs in `computed`.
- With the index as key Vue reuses the wrong row after filtering.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no finding under `vue/`.
- [ ] Every prop has a type, and nothing writes to a prop.
- [ ] Change the list from outside: the shown part follows.
- [ ] An empty result says what was searched.
