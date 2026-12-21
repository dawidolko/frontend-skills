# Page transitions and prerendering reference

Depth for the `fe-page-transitions` skill. Rule ids in brackets: `frontend-skills explain <id>`. Baseline status from the web-features package 3.51.0, read on 2026-12-22.

## Status

| Feature | Baseline | Where it is missing |
| --- | --- | --- |
| Same-document view transitions | Newly available since 2025-10-14 | Older browsers: the update simply happens |
| Cross-document view transitions | Newly available since 2026-12-08 | Older browsers: a normal page load |
| Speculation rules | Not Baseline: Chromium 109, Safari 27.3 | Firefox ignores the script |

All three are enhancements: write no fallback, only check that nothing depends on them.

## A speculation script for a content site

```html
<script type="speculationrules">
{
  "prefetch": [{
    "where": { "and": [
      { "href_matches": "/*" },
      { "not": { "href_matches": "/logout" } },
      { "not": { "href_matches": "/*\\?*(^|&)add-to-cart=*" } },
      { "not": { "selector_matches": "[download], [rel~=nofollow], .no-prefetch" } }
    ] },
    "eagerness": "moderate"
  }],
  "prerender": [{ "where": { "selector_matches": ".next-step" }, "eagerness": "moderate" }]
}
</script>
```

| Eagerness | When it starts |
| --- | --- |
| `immediate` | As soon as the rule is read; the default for `urls` lists |
| `eager` | On a slight sign of interest, such as a very short hover |
| `moderate` | After a hover of about 200 ms, or when a link stays in view after scrolling on a phone |
| `conservative` | On pointer or touch down; the default for `where` rules |

- The script is parsed as one document: a trailing comma or a comment disables all of it [perf/speculation-rules-valid].
- With a Content-Security-Policy, give the script a hash or a nonce in `script-src` (`'inline-speculation-rules'` covers only scripts added by JavaScript), or send the `Speculation-Rules` header.
- The server can recognise the request by `Sec-Purpose: prefetch` (and `prefetch;prerender`).

## Code during prerender

```js
const onceVisible = (run) => (document.prerendering ? document.addEventListener('prerenderingchange', run, { once: true }) : run())
onceVisible(() => sendPageView())
```

## View transitions between pages

```css
@view-transition { navigation: auto; }
.product-photo { view-transition-name: product-photo; }        /* one element per page */

@media (prefers-reduced-motion: reduce) {
  ::view-transition-group(*), ::view-transition-old(*), ::view-transition-new(*) { animation: none; }
}
```

Both pages are same-origin and both carry the rule. For a list that opens a detail page, name the clicked item in the `pageswap` event and the matching photo in `pagereveal`, and remove both names when `viewTransition.finished` settles, so the page kept in the back/forward cache has none.

## View transitions inside a page

```js
function update(change) {
  if (!document.startViewTransition) return change()
  return document.startViewTransition(change).finished
}
```

In a list the name comes from the data: `style={{ viewTransitionName: 'card-' + id, viewTransitionClass: 'card' }}`, and `::view-transition-group(.card)` styles them together. Two visible elements with one name reject `ready` and the change happens with no animation [css/view-transition-name-unique].

## Sources

- MDN, Speculation Rules API: https://developer.mozilla.org/en-US/docs/Web/API/Speculation_Rules_API
- MDN, script type="speculationrules": https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script/type/speculationrules
- Chrome for Developers, Prerender pages: https://developer.chrome.com/docs/web-platform/prerender-pages
- MDN, Using the View Transition API: https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API/Using
- MDN, @view-transition: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@view-transition
- web-features (Baseline data): https://github.com/web-platform-dx/web-features
