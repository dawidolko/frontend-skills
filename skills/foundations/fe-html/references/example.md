# Worked example: the frame of a page

The task: "Start a page for our repair workshop." The first version looks right in the browser and is wrong underneath.

## Bad

```html
<html>
<head>
  <script src="/app.js"></script>
</head>
<body>
  <h1>Repair workshop</h1>
  <h4>Opening hours</h4>
  <ul>
    <p>Monday to Friday, 9:00 to 17:00</p>
  </ul>
  <button>Call us</button>
</body>
</html>
```

The audit reports `a11y/html-lang`, `a11y/page-title`, `responsive/viewport-meta`, `a11y/heading-order`, `a11y/list-children`, `html/doctype`, `perf/render-blocking-script`, `seo/meta-description`, `html/button-type`.

## Good

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Repair workshop in Rzeszów: hours and prices</title>
  <meta name="description" content="We repair chairs, lamps and radios. Open Monday to Friday, 9:00 to 17:00.">
  <script src="/app.js" defer></script>
</head>
<body>
  <main>
    <h1>Repair workshop</h1>
    <h2>Opening hours</h2>
    <p>Monday to Friday, 9:00 to 17:00</p>
    <p><a href="tel:+48170000000">Call 17 000 00 00</a></p>
  </main>
</body>
</html>
```

## Why

- Without the doctype the browser uses the layout rules of the nineties.
- `lang` chooses the voice of a screen reader, the hyphenation and the offer to translate.
- A script in the head without `defer` stops the page until it has arrived and run.
- The step from `h1` to `h4` tells a person who jumps by headings that something is missing. The size belongs in CSS.
- Calling is a link with `tel:`, not a button that needs a script.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports nothing for the file.
- [ ] The list of headings alone reads like a table of contents.
- [ ] The title says what the page is, before the name of the site.
- [ ] Turn CSS off: the order still makes sense.
