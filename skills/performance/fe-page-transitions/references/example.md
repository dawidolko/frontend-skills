# Worked example: from the list to the product, without a white flash

The task: "Let the photo grow from the list into the page of the product, and make the next page quick."

## Bad

```html
<style>
  @view-transition { navigation: auto; }
  .photo { view-transition-name: photo; }
</style>
<a href="/bowl"><img class="photo" src="/bowl.avif" width="320" height="240" alt="Bowl"></a>
<a href="/lamp"><img class="photo" src="/lamp.avif" width="320" height="240" alt="Lamp"></a>
<a href="/logout">Sign out</a>
<script type="speculationrules">
{ "prerender": [{ "urls": ["/bowl", "/logout"] }] }
</script>
```

The audit reports `perf/speculation-rules-unsafe-url`. A person or the agent checks `css/view-transition-name-unique`.

## Good

```html
<style>
  @media (prefers-reduced-motion: no-preference) {
    @view-transition { navigation: auto; }
  }
  .photo-bowl { view-transition-name: photo-bowl; }
  .photo-lamp { view-transition-name: photo-lamp; }
</style>
<a href="/bowl"><img class="photo-bowl" src="/bowl.avif" width="320" height="240" alt="Bowl"></a>
<a href="/lamp"><img class="photo-lamp" src="/lamp.avif" width="320" height="240" alt="Lamp"></a>
<a href="/logout">Sign out</a>
<script type="speculationrules">
{ "prerender": [{ "where": { "href_matches": ["/bowl", "/lamp"] }, "eagerness": "moderate" }] }
</script>
```

## Why

- Each name may be on the page once. With two photos of one name the browser skips the whole transition.
- Preparing `/logout` in advance signs the person out. Only pages that change nothing may be prepared.
- `moderate` waits until the pointer rests on a link, so nothing is loaded for nothing.
- People who asked for less motion get the page at once.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `perf/speculation-rules-` finding.
- [ ] In a browser without view transitions the links work as always.
- [ ] Visits are counted when the page is shown, not when it is prepared (`document.prerendering`).
- [ ] After the change the title is new and the focus is at the start of the page.
