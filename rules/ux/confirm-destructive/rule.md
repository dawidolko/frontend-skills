---
id: ux/confirm-destructive
title: An action that destroys data can be undone, or asks first and names what will be lost.
severity: serious
check: manual
applies:
  - html
  - angular
  - vue
  - svelte
  - astro
  - jsx
wcag:
  - 3.3.4
level: AA
skill: fe-ui-states
since: 1.0.0
sources:
  - title: WCAG 2.2, Understanding SC 3.3.4 Error Prevention (Legal, Financial, Data)
    url: https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html
  - title: GOV.UK Design System, Button, warning buttons
    url: https://design-system.service.gov.uk/components/button/#warning-buttons
---

## Why

"Are you sure?" with OK and Cancel is answered by habit after the third time, and it does not say what is about to vanish. An undo costs careful people nothing and saves the careless ones.

## Fix

Prefer an undo that lasts long enough to notice the mistake. Where that is impossible, ask in a dialog that names the object and the consequence, put the verb on the button ("Delete 3 invoices"), and let focus start on the safe choice.

## Examples

```html
<!-- bad -->
<p>Are you sure?</p><button>OK</button><button>Cancel</button>
<!-- good -->
<h2>Delete the project "Winter shop"?</h2>
<p>Its 48 images will be deleted for everyone. This cannot be undone.</p>
<button autofocus>Keep the project</button><button class="danger">Delete the project</button>
```
