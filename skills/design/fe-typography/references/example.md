# Worked example: a page that is pleasant to read

The task: "Set the text of an article."

## Bad

```css
article { font-size: 13px; line-height: 1.1; text-align: justify; }
article h2 { font-size: 21px; }
article h3 { font-size: 19px; }
article .date { font-size: 10px; }
```

The audit reports `design/tiny-text`, `a11y/justified-text`, `css/rem-units`, `design/line-height`. A person or the agent checks `design/measure`, `design/type-scale`.

## Good

```css
article { max-width: 65ch; font-size: 1.125rem; line-height: 1.6; }
article h2 { margin-block: 2em 0.5em; font-size: 1.75rem; line-height: 1.2; text-wrap: balance; }
article h3 { margin-block: 1.5em 0.4em; font-size: 1.375rem; line-height: 1.25; }
article .date { font-size: 0.875rem; }
```

## Why

- A line of more than about 75 signs makes the eye lose the next one. `65ch` follows the font.
- Justified text without good hyphenation opens holes between the words, which is hard for people with dyslexia.
- 21 and 19 px look like the same size with a mistake. A scale has steps that can be seen.
- Big text needs less space between the lines, small text more.
- A heading stands closer to its own text than to the one before.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `design/tiny-text` and no `a11y/justified-text`.
- [ ] `npx github:dawidolko/frontend-skills review` lists at most six or seven sizes for the whole project.
- [ ] Try the longest real heading, and a word such as "Konstantynopolitańczykowianeczka" at 320 px.
- [ ] Polish signs, digits and quotes come from the same font as the rest.
