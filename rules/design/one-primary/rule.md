---
id: design/one-primary
title: A view has one main action, and it is the only button that looks like one.
severity: moderate
check: manual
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
  - title: GOV.UK Design System, Button
    url: https://design-system.service.gov.uk/components/button/
  - title: U.S. Web Design System, Button
    url: https://designsystem.digital.gov/components/button/
---

## Why

Three filled buttons in a row make the person read all three. With one strong button the next step is seen before anything is read, and the quieter ones are still there for those who look.

## Fix

Name the one thing most people came to do and give it the filled style. The others become outlined or plain text buttons. A destructive action is never the strongest unless deleting is the purpose of the view.

## Examples

```html
<!-- bad -->
<button class="btn primary">Save</button> <button class="btn primary">Preview</button> <button class="btn primary">Cancel</button>
<!-- good -->
<button class="btn primary">Save</button> <button class="btn">Preview</button> <a href="/orders">Cancel</a>
```
