---
id: design/placeholder-copy
title: No page ships with lorem ipsum; real words decide the layout.
severity: moderate
check: static
applies:
  - html
  - angular
  - vue
  - svelte
  - astro
  - jsx
skill: fe-ui-craft
since: 1.0.0
sources:
  - title: GOV.UK, Writing for GOV.UK
    url: https://www.gov.uk/guidance/content-design/writing-for-gov-uk
  - title: U.S. Web Design System, Typography
    url: https://designsystem.digital.gov/components/typography/
---

## Why

Filler text has even word lengths and no meaning, so a layout that fits it breaks on a real name, a long German noun or an empty value. When it reaches production, a visitor reads it as an unfinished site.

## Fix

Write the real sentence, even as a first draft, and try the shortest, the longest and the missing value. If the words are not known yet, ask for them and leave the block out until they are.

## Examples

```html
<!-- bad -->
<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
<!-- good -->
<p>Your tent leaves the warehouse today and arrives on Thursday.</p>
```
