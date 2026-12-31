# Vuetify reference

Depth for `fe-vuetify`. Checked 2026-12-31 with Vuetify 4.4 (needs Vue 3.5).

## Theme and defaults

```ts
import { createVuetify } from 'vuetify'

export default createVuetify({
  theme: {
    defaultTheme: 'system',
    themes: {
      light: { colors: { background: '#f6f8f7', surface: '#ffffff', primary: '#005e55', 'on-primary': '#ffffff' } },
      dark: { dark: true, colors: { background: '#101615', surface: '#18211f', primary: '#7fd8c8', 'on-primary': '#00201c' } }
    }
  },
  defaults: {
    VBtn: { variant: 'flat', rounded: 'lg' },
    VTextField: { variant: 'outlined', density: 'comfortable' },
    VCard: { elevation: 0, border: true }
  }
})
```

`defaults` is what makes an app stop looking like the Material demo. A part of the page can differ with `v-defaults-provider`.

## Layers

Version 4 declares `vuetify-core`, `vuetify-components`, `vuetify-overrides`, `vuetify-utilities` and `vuetify-final`. Order your own between them in a small file linked from the page, not imported by the bundler, which may move it:

```css
@layer vuetify-core, vuetify-components, vuetify-overrides, app-base, app-components, vuetify-utilities, app-utilities, vuetify-final;
```

A stylesheet without a layer beats all of them. After the upgrade an old reset such as `* { margin: 0 }` therefore removes the spacing of the components: put it in `app-base`, or delete it.

## Activators

```vue
<v-menu>
  <template #activator="{ props }">
    <v-btn v-bind="props" icon="mdi-dots-vertical" aria-label="More actions for order 1204" />
  </template>
  <v-list>
    <v-list-item title="Print" @click="print" />
  </v-list>
</v-menu>
```

With a tooltip on the same button merge both: `v-bind="mergeProps(menu, tooltip)"`.

## Forms

```vue
<v-form ref="form" validate-on="submit lazy" @submit.prevent="save">
  <v-text-field v-model="email" label="Email" type="email" autocomplete="email" :rules="[required, isEmail]" />
</v-form>
```

`validate()` is asynchronous and gives `{ valid, errors }`; the first entry of `errors` has the `id` of the field to focus.

## From 3 to 4

| Changed | Do |
| --- | --- |
| The global reset is gone | put back only `margin: 0` for headings and lists, in `@layer vuetify-core.reset` |
| Everything is in layers | remove `!important`, check unlayered CSS |
| `text-h1` … `text-caption` | the names of the new type scale; there is a codemod |
| `elevation-6` … `elevation-24` | 0 to 5 |
| Breakpoints `md` 960, `lg` 1280, `xl` 1920 | 840, 1145, 1545; set `display.thresholds` to keep the old ones |
| Theme `light` by default | `system`; set `defaultTheme` |
| `v-row` with `dense` and negative margins | uses `gap`; remove `mx-0` and `pa-0` that fought it |
| Buttons in capitals | normal case |
| `item` in the slots of a select | is the raw item; `internalItem` is the old one |

The codemods are in the package `vuetify-codemods`. Take screenshots before you start: most of these changes compile and only look wrong.

## Sources

- Vuetify, Upgrade guide: https://vuetifyjs.com/en/getting-started/upgrade-guide/
- Vuetify, CSS layers: https://vuetifyjs.com/en/styles/layers/
- Vuetify, Theme: https://vuetifyjs.com/en/features/theme/
- Vuetify, Global configuration: https://vuetifyjs.com/en/features/global-configuration/
- Vuetify, Accessibility: https://vuetifyjs.com/en/features/accessibility/
