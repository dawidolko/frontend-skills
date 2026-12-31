# Worked example: a product for the search results

The task: "Show the price and the stock in the search results."

## Bad

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Product",
  "description": "The best bowl",
  "aggregateRating": { "@type": "AggregateRating", "ratingValue": "5" },
  "offers": { "@type": "Offer", "price": "59 zł" }
}
</script>
```

The audit reports `seo/jsonld-required`.

## Good

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Stoneware bowl, 14 cm",
  "image": "https://shop.example.com/bowl.jpg",
  "description": "Dark glaze, safe in the dishwasher.",
  "offers": {
    "@type": "Offer",
    "price": "59.00",
    "priceCurrency": "PLN",
    "availability": "https://schema.org/InStock",
    "url": "https://shop.example.com/bowl"
  }
}
</script>
```

## Why

- Without `name` the whole block is ignored.
- A price is a number with a point; the currency has its own field.
- The five stars had no reviews behind them. What is not on the page may not be in the data; Google can take the rich result away for it.
- Everything in the block is also written on the page, where people can read it.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `seo/jsonld-required`.
- [ ] The page passes the Rich Results Test without an error.
- [ ] The price in the data comes from the same place as the price on the page.
- [ ] A sold out product says `OutOfStock` in both.
