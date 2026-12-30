---
id: html/nested-form
title: A form is never placed inside another form.
severity: serious
check: static
applies:
  - html
  - angular
  - vue
  - svelte
  - astro
  - jsx
skill: fe-forms
since: 1.0.0
sources:
  - title: WHATWG HTML, the form element (content model)
    url: https://html.spec.whatwg.org/multipage/forms.html#the-form-element
  - title: MDN, the Form element
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/form
---

## Why

The HTML parser throws the inner `<form>` tag away, so its fields belong to the outer form and its button submits the wrong thing. In a server-rendered app the client then finds a different tree and hydration fails.

## Fix

Move the inner form out and connect its controls with the `form` attribute, or make the inner part a group of buttons that call the server on their own.

## Examples

```html
<!-- bad -->
<form action="/order"><form action="/coupon"><button>Apply</button></form></form>
<!-- good -->
<form action="/order">
  <input name="code" form="coupon"><button form="coupon">Apply</button>
</form>
<form id="coupon" action="/coupon"></form>
```
