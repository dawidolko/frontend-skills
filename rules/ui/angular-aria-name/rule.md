---
id: ui/angular-aria-name
title: A listbox, toolbar, tree, grid or tab list of Angular Aria has a name.
severity: serious
check: static
applies:
  - angular
stack:
  - angular-aria
wcag:
  - 4.1.2
level: A
skill: fe-angular-aria
since: 1.1.0
sources:
  - title: Angular Aria, overview
    url: https://angular.dev/guide/aria/overview
  - title: Angular Aria, Listbox
    url: https://angular.dev/guide/aria/listbox
  - title: ARIA APG, Providing accessible names
    url: https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/
---

## Why

The directives set roles, states and keys. The name is the one thing they cannot know, and without it a person hears "listbox" and not what the list is for.

## Fix

Add `aria-label`, or `aria-labelledby` with the id of the heading that is already on the screen.

## Examples

```html
<!-- bad -->
<div ngListbox [(value)]="size">…</div>
<!-- good -->
<h3 id="size">Size</h3>
<div ngListbox aria-labelledby="size" [(value)]="size">…</div>
```
