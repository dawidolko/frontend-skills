---
id: solid/no-removed-api
title: Solid 2 code does not use the imports and attributes that version 2 removed.
severity: serious
check: static
applies:
  - jsx
stack:
  - solid
skill: fe-solid
since: 1.0.0
sources:
  - title: Solid, Migrating to 2.0
    url: https://github.com/solidjs/solid/blob/main/documentation/solid-2.0/MIGRATION.md
  - title: Solid, cheat sheet of version 2
    url: https://github.com/solidjs/solid/blob/main/packages/solid/CHEATSHEET.md
---

## Why

Most examples and most of what a model learned are Solid 1. In version 2 the `solid-js/web` and `solid-js/store` entries are gone and many names changed, so such code fails at build time, or renders an attribute that does nothing.

## Fix

Import rendering from `@solidjs/web` and stores from `solid-js`, and use the new names: `Loading`, `Errored`, `merge`, `omit`, `onSettled`, an async `createMemo` in place of `createResource`, `class` in place of `classList`.

## Examples

```jsx
// bad
import { createResource, Suspense } from 'solid-js'
import { render } from 'solid-js/web'
// good
import { createMemo, Loading } from 'solid-js'
import { render } from '@solidjs/web'
```
