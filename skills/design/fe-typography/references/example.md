# Worked example: a page that is pleasant to read

The task: "Set the text of an article."

## Bad

```html
<style>
  article { padding: 20px; background: #ffffff; color: #888888; font-family: Inter, system-ui, sans-serif; font-size: 13px; line-height: 1.1; text-align: justify; }
  article h2 { font-size: 21px; font-weight: 800; background: linear-gradient(90deg, #6366f1, #ec4899); background-clip: text; color: transparent; }
  article h3 { margin: 20px 0; font-size: 19px; }
  article .date { font-size: 10px; text-transform: uppercase; letter-spacing: 3px; }
</style>
<article>
  <p class="date">14 January 2027</p>
  <h2>The bridge that waited for a signature</h2>
  <p>For eleven months the new bridge in Dynów stood finished and closed. The asphalt was dry, the lamps were on at night, and everybody drove eighteen kilometres around. What was missing was one page, and for most of that time nobody knew whose desk it was on.</p>
  <h3>A folder in the wrong building</h3>
  <p>The page had been sent in February to an office that moved in March. The post was forwarded for thirty days, which is the rule, and after that it went into a box.</p>
</article>
```

The audit reports `a11y/contrast-literal`, `a11y/justified-text`, `css/rem-units`, `design/line-height`, `design/tiny-text`. A person or the agent checks `design/measure`, `design/type-scale`.

## Good

```html
<style>
  article { max-width: 42rem; padding: 2rem 1.5rem 2.5rem; background: #ffffff; color: #1b1b1f; font: 1.1875rem/1.6 "Source Serif 4", Charter, Georgia, serif; }
  article h2 { margin: 0.25rem 0 1rem; font-size: clamp(2rem, 1.4rem + 3vw, 3rem); font-weight: 600; line-height: 1.06; letter-spacing: -0.025em; text-wrap: balance; }
  article h3 { margin: 2.25rem 0 0.5rem; font-size: 1.5rem; font-weight: 600; line-height: 1.2; letter-spacing: -0.01em; }
  article p { max-width: 62ch; margin: 0 0 1em; text-wrap: pretty; }
  article .lead { font-size: 1.375rem; line-height: 1.45; }
  article .date { margin: 0; color: #5c5c66; font: 500 0.9375rem/1.4 "Public Sans", system-ui, sans-serif; }
  article .date::after { content: ""; display: block; width: 3rem; margin: 1.25rem 0; border-top: 3px solid #b3261e; }
</style>
<article>
  <p class="date">14 January 2027, 6 minutes</p>
  <h2>The bridge that waited for a signature</h2>
  <p class="lead">For eleven months the new bridge in Dynów stood finished and closed. What was missing was one page.</p>
  <p>The asphalt was dry, the lamps were on at night, and everybody drove eighteen kilometres around. For most of that time nobody knew whose desk the page was on.</p>
  <h3>A folder in the wrong building</h3>
  <p>It had been sent in February to an office that moved in March. The post was forwarded for thirty days, which is the rule, and after that it went into a box.</p>
</article>
```

## Why

- A line of more than about 75 signs makes the eye lose the next one. `62ch` follows the font.
- Justified text without good hyphenation opens holes between the words, which is hard for people with dyslexia.
- 21 and 19 px look like the same size with a mistake. A scale has steps that can be seen: 48, 24, 22, 19.
- Big text needs less space between the lines, small text more.
- A heading stands closer to its own text than to the one before.
- The character comes from one serif used well and one red line, not from a gradient in the letters.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `design/tiny-text` and no `a11y/justified-text`.
- [ ] `npx github:dawidolko/frontend-skills review` lists at most six or seven sizes for the whole project.
- [ ] Try the longest real heading, and a word such as "Konstantynopolitańczykowianeczka" at 320 px.
- [ ] Polish signs, digits and quotes come from the same font as the rest.
