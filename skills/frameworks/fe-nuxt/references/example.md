# Worked example: a page of an article

The task: "Show an article, with the number of readers from an outside service."

## Bad

```vue pages/articles/[slug].vue
<script setup>
const views = ref(0)
const width = window.innerWidth
const route = useRoute()
const article = await $fetch(`/api/articles/${route.params.slug}`)
const stats = await $fetch('https://stats.example.com', { headers: { key: process.env.STATS_KEY } })
</script>

<template>
  <a href="/articles">All articles</a>
  <h1>{{ article.title }}</h1>
</template>
```

The audit reports `nuxt/no-browser-api-in-setup`, `nuxt/no-bare-fetch-in-setup`, `nuxt/runtime-config-not-process-env`.

## Good

```vue pages/articles/[slug].vue
<script setup>
const route = useRoute()
const { data: article, error } = await useFetch(() => `/api/articles/${route.params.slug}`)
if (error.value) throw createError({ statusCode: 404, statusMessage: 'There is no such article', fatal: true })
useSeoMeta({ title: () => article.value.title, description: () => article.value.summary })
</script>

<template>
  <NuxtLink to="/articles">All articles</NuxtLink>
  <h1>{{ article.title }}</h1>
  <p>Read {{ article.views }} times</p>
</template>
```

## Why

- `$fetch` in `setup` runs on the server and again in the browser. `useFetch` sends the result along with the page.
- `window` does not exist on the server, so the page failed before anybody saw it.
- `process.env` in a page is empty in the browser. The key stays in the handler `server/api/articles`, which reads `useRuntimeConfig()` and adds the number of readers.
- `NuxtLink` changes the page without loading everything again.

## Checklist

- [ ] `npx nuxi build` passes, and the page source holds the title of the article.
- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no finding under `nuxt/`.
- [ ] The network tab shows no second request for the article after loading.
- [ ] An unknown slug answers with 404.
