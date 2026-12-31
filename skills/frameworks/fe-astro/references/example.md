# Worked example: a page with one interactive part

The task: "Build a page with a search over our articles."

## Bad

```astro src/pages/articles.astro
---
import Search from '../components/Search.jsx'
import Hero from '../components/Hero.astro'
const key = import.meta.env.PUBLIC_API_SECRET
---
<Hero client:load />
<Search client:only />
<script is:inline src="../scripts/menu.js"></script>
```

The audit reports `security/no-secrets-in-client-env`, `astro/public-env-secret`, `astro/client-only-framework`, `astro/directive-on-framework-component`.

## Good

```astro src/pages/articles.astro
---
import Search from '../components/Search.jsx'
import Hero from '../components/Hero.astro'
---
<Hero />
<Search client:idle />
<script>
  import '../scripts/menu.js'
</script>
```

## Why

- `client:load` on an Astro component does nothing: it has no code for the browser.
- `client:only` needs the name of the framework and leaves an empty place until the script has run. With `client:idle` the field is in the HTML from the start.
- `PUBLIC_` sends the value to the browser, and a secret does not belong there.
- An inline script with a path from the source folder leads nowhere after the build. A plain `script` is bundled.

## Checklist

- [ ] `npx astro check` passes.
- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no finding under `astro/`.
- [ ] The page can be read with JavaScript turned off.
- [ ] Every `client:` directive can be explained: what does the visitor do there, and how soon?
