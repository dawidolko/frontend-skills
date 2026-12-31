# Worked example: a form with the current names

The task: "Add a country list and a button to delete the address." The first version follows a tutorial for PrimeVue 3.

## Bad

```vue
<script setup>
import Button from 'primevue/button'
import Dropdown from 'primevue/dropdown'
</script>

<template>
  <Dropdown v-model="country" :options="countries" placeholder="Country" />
  <Button icon="pi pi-trash" />
</template>
```

The audit reports `ui/library-icon-button-name`, `ui/primevue-old-names`.

## Good

```vue
<script setup>
import Button from 'primevue/button'
import Select from 'primevue/select'

const country = defineModel({ type: String })
defineProps({ countries: { type: Array, required: true } })
defineEmits(['remove'])
</script>

<template>
  <label for="country">Country</label>
  <Select v-model="country" input-id="country" :options="countries" />
  <Button icon="pi pi-trash" aria-label="Delete the address" severity="danger" @click="$emit('remove')" />
</template>
```

## Why

- Version 4 renamed `Dropdown` to `Select`. The old name still loads with a warning and goes away.
- `input-id` puts the id on the part that takes the focus, so the label works. `id` would land on the wrapper.
- A button with only an icon needs `aria-label`.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `ui/primevue-old-names`.
- [ ] Colours change in the preset (`definePreset`), not with CSS that overrides `.p-button`.
- [ ] A click on each label puts the focus into its component.
- [ ] The whole form can be filled in with the keyboard.
