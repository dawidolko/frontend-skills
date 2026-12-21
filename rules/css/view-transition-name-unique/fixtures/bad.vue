<template>
  <ul><li v-for="p in posts" :key="p.id" style="view-transition-name: card">{{ p.title }}</li></ul>
</template>
