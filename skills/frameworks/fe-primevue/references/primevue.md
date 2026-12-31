# PrimeVue reference

Depth for `fe-primevue`. Checked 2026-12-31 with PrimeVue 5.0 (needs Vue 3.5) and @primeuix/themes 3.1.

## One preset [css/design-tokens]

```ts
import { definePreset } from '@primeuix/themes'
import Aura from '@primeuix/themes/aura'

const Brand = definePreset(Aura, {
  semantic: {
    primary: { 50: '{teal.50}', 500: '{teal.500}', 600: '{teal.600}', 700: '{teal.700}', 950: '{teal.950}' },
    colorScheme: {
      light: { primary: { color: '{primary.700}', contrastColor: '#ffffff', hoverColor: '{primary.800}' } },
      dark: { primary: { color: '{primary.300}', contrastColor: '{primary.950}' } }
    }
  }
})

app.use(PrimeVue, { theme: { preset: Brand, options: { darkModeSelector: '.dark', cssLayer: { name: 'primevue', order: 'base, primevue, app' } } } })
```

| Tier | Example | Change it when |
| --- | --- | --- |
| primitive | `teal.500` | the palette itself is yours |
| semantic | `primary.color`, `focus.ring.width` | the whole app should follow |
| component | `button.border.radius` | one component is an exception |

Measure the pair `primary.color` and `contrastColor`: `frontend-skills contrast "#0f766e" "#ffffff"`. The middle steps of a palette rarely carry white text.

## Pass-through

```vue
<Select v-model="city" :options="cities" option-label="name" input-id="city" :pt="{ overlay: { class: 'city-list' } }" />
```

Set what all instances share once, in `app.use(PrimeVue, { pt: { … } })`.

## Table

```vue
<DataTable :value="orders" data-key="id" lazy paginator :rows="25" :total-records="total" :loading="loading" @page="load" @sort="load">
  <template #empty>No orders match. <button type="button" @click="clear">Clear the filters</button></template>
  <Column field="number" header="Order" sortable />
  <Column field="total" header="Total" body-class="is-number" />
</DataTable>
```

Without `lazy` the component sorts only the rows it has, so page 1 is sorted and the rest is not.

## Forms

`Form` takes `:initial-values`, `:resolver` and `@submit`; a field takes part by its `name`. The state of a field is `$form.email?.invalid` and `$form.email.error?.message`. `submit` runs also when the form is invalid: check `valid` first.

## Renamed and removed [ui/primevue-old-names]

| Old | Now |
| --- | --- |
| Dropdown | Select |
| Calendar | DatePicker |
| InputSwitch | ToggleSwitch |
| OverlayPanel | Popover |
| TabView, TabMenu | Tabs |
| Chips, InputChips | InputTags |
| InlineMessage | Message |
| AccordionTab | AccordionPanel, AccordionHeader, AccordionContent |
| `@primevue/themes` | `@primeuix/themes` |

Deprecated in 5 and removed in 6: MultiSelect (use Select with `multiple`), Password (InputPassword), the `label` and `icon` props of Button (use the slot).

## Sources

- PrimeVue, Styled mode: https://primevue.dev/theming/styled
- PrimeVue, Migration to v5: https://primevue.dev/migration/v5
- PrimeVue, Pass Through: https://primevue.dev/passthrough
- PrimeVue, Forms: https://primevue.dev/forms
- PrimeVue, DataTable: https://primevue.dev/datatable
