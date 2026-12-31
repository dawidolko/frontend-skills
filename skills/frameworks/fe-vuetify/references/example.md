# Worked example: a card with actions

The task: "Show a booking with buttons to edit and cancel it, in Vuetify."

## Bad

```vue
<template>
  <v-card>
    <v-card-title>Room 4</v-card-title>
    <v-btn icon="mdi-pencil" />
    <v-btn icon="mdi-delete" />
  </v-card>
</template>

<style>
.v-btn { background: #6750a4 !important; }
</style>
```

The audit reports `ui/library-icon-button-name`.

## Good

```vue
<template>
  <v-card>
    <v-card-title tag="h2">Room 4</v-card-title>
    <v-card-text>Tuesday, 12 January, 9:40</v-card-text>
    <v-card-actions>
      <v-btn color="primary" variant="tonal">Change the time</v-btn>
      <v-btn icon="mdi-delete" aria-label="Cancel the booking of room 4" />
    </v-card-actions>
  </v-card>
</template>
```

## Why

- Two icon buttons without names are announced as "button, button".
- `!important` on `.v-btn` changes every button and breaks its hover and disabled looks. `color="primary"` takes the colour of the theme, with a text colour that fits.
- The title was a `div`. As `h2` it is in the outline of the page.
- The more important action has words. A pencil alone could also mean changing the name.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `ui/library-icon-button-name`.
- [ ] Colours stand in `createVuetify({ theme })` for light and dark, and the components only name them.
- [ ] The page has one `h1`, and the cards continue the order.
- [ ] `v-dialog` and `v-menu` are used instead of a layer of your own with a `z-index`.
