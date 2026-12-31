<!-- Written by tools/docs.mjs from skills/frameworks/fe-angular/SKILL.md. Change the skill, not this page. -->

# Angular components (`fe-angular`)

Writes and reviews Angular 22 components, templates and services - signals, built-in control flow, zoneless and OnPush defaults, SSR and hydration, NgOptimizedImage, router accessibility, DomSanitizer - for fast, accessible apps. Use when editing a .component.ts or .component.html, migrating from *ngIf or NgModules, or asked to review Angular code.

| | |
| --- | --- |
| Area | Frameworks and component libraries |
| Installed when the project has | `angular` |
| Loaded for files like | `**/*.component.ts` `**/*.component.html` `**/*.service.ts` `**/app.config.ts` `**/*.routes.ts` |
| Size (estimated tokens) | 78 always, 1207 when used, 2088 and 511 for the reference |
| Source | [SKILL.md](../../skills/frameworks/fe-angular/SKILL.md), [angular.md](../../skills/frameworks/fe-angular/references/angular.md), [example.md](../../skills/frameworks/fe-angular/references/example.md) |

## What it tells the agent

- Use `@if`, `@for` and `@switch`; `*ngIf`, `*ngFor` and `NgSwitch` are deprecated since v20 (angular/control-flow).
- `@for` tracks a unique field (`track item.id`), not the object (angular/for-track-id).
- Two-way binding is `[(value)]`, never `([value])` (angular/banana-in-box).
- Derive state with `computed()` or `linkedSignal()`; `effect()` only syncs with the outside world (angular/computed-not-effect).
- Change signals with `set()` and `update()` and new values; never mutate their contents.
- Static images use `ngSrc` with `width` and `height` (or `fill`), the LCP image `priority` (angular/ng-optimized-image).
- `routerLinkActive` links set `ariaCurrentWhenActive="page"` (angular/router-aria-current); move focus to the main heading after navigation.
- With SSR, no direct `window`, `document` or `localStorage`; inject `DOCUMENT` or use `afterNextRender()` (angular/ssr-browser-globals).
- Write `<tbody>` in every table (angular/table-tbody).
- Never pass data to `bypassSecurityTrust*`; bind `[innerHTML]` and let Angular sanitize (angular/no-bypass-security-trust).
- Interactive elements are native `<button>` and `<a>`, also as component hosts (`button[appButton]`) (a11y/no-click-on-static).

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`angular/control-flow`](../../rules/angular/control-flow/rule.md) | minor | audit | Templates use the built-in @if, @for and @switch blocks, not the *ngIf, *ngFor and *ngSwitch directives deprecated in v20. |
| [`angular/for-track-id`](../../rules/angular/for-track-id/rule.md) | moderate | audit | An @for block tracks a stable unique field of the item (track item.id), not the item object itself. |
| [`angular/ng-optimized-image`](../../rules/angular/ng-optimized-image/rule.md) | moderate | audit | Static images in Angular templates use NgOptimizedImage (ngSrc with width and height, or fill), not a plain src. |
| [`angular/router-aria-current`](../../rules/angular/router-aria-current/rule.md) | moderate | audit | A routerLinkActive link also sets ariaCurrentWhenActive, so the current page is announced, not only styled. |
| [`angular/table-tbody`](../../rules/angular/table-tbody/rule.md) | moderate | audit | Table rows in Angular templates sit inside an explicit tbody (or thead/tfoot); the browser inserts one and hydration fails. |
| [`angular/banana-in-box`](../../rules/angular/banana-in-box/rule.md) | moderate | audit | Two-way binding is written [(prop)], brackets outside; ([prop]) silently binds an event named [prop] instead. |
| [`angular/computed-not-effect`](../../rules/angular/computed-not-effect/rule.md) | moderate | a person | Derive state with computed() (or linkedSignal()); never copy one signal into another inside effect(). |
| [`angular/ssr-browser-globals`](../../rules/angular/ssr-browser-globals/rule.md) | serious | a person | Code that runs on the server never touches window, document, navigator or localStorage directly; use DI or afterNextRender. |
| [`angular/no-bypass-security-trust`](../../rules/angular/no-bypass-security-trust/rule.md) | serious | a person | DomSanitizer bypassSecurityTrust* calls never receive user or server data; each one is a reviewed exception. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-angular
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-angular/)
