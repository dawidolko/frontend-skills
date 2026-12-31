# Worked example: the head of a product page

The task: "Make the page look right in Google and when it is shared."

## Bad

```html
<!doctype html>
<html lang="en">
<head>
  <title>Home</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <link rel="canonical" href="/bowl">
  <meta property="og:image" content="/bowl.jpg">
</head>
<body>
  <a onclick="go('/lamps')">Lamps</a>
</body>
</html>
```

The audit reports `a11y/link-is-link`, `js/no-inline-handlers`, `seo/canonical-valid`, `seo/meta-description`, `seo/og-absolute-url`. A person or the agent checks `seo/title-unique`, `seo/indexable`.

## Good

```html
<!doctype html>
<html lang="en">
<head>
  <title>Stoneware bowl with a dark glaze, 14 cm</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Made by hand in Rzeszów, safe in the dishwasher. 59 zł, leaves within two days.">
  <link rel="canonical" href="https://shop.example.com/bowl">
  <meta property="og:image" content="https://shop.example.com/bowl.jpg">
</head>
<body>
  <a href="/lamps">Lamps</a>
</body>
</html>
```

## Why

- `noindex` was left over from the test server. It is the most expensive line on the page.
- "Home" is the title of half the internet. The new one holds the words people search for.
- The canonical address and the picture need the whole address; other programs read them without knowing the page.
- A search engine follows `href`. It does not click.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no finding under `seo/`.
- [ ] `curl -s https://shop.example.com/bowl` shows the title and the text without JavaScript.
- [ ] No two pages have the same title.
- [ ] A page that is gone answers with 404 or 410, not with a friendly 200.
- [ ] Both language versions name each other and themselves in `hreflang`.
