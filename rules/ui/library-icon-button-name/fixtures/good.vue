<template>
  <v-btn icon="mdi-delete" aria-label="Delete the invoice" @click="remove" />
  <v-btn icon="mdi-plus" text="Add a line" />
  <v-btn prepend-icon="mdi-plus">Add a line</v-btn>
  <v-btn v-bind="props" icon="mdi-dots-vertical" />
  <Button icon="pi pi-times" label="Close" @click="close" />
  <Button icon="pi pi-times" :aria-label="t('close')" @click="close" />
</template>
