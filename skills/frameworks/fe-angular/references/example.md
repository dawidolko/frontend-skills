# Worked example: a list of flats

The task: "Show the flats with a picture; a counter says how many are free."

## Bad

```html src/app/flats.component.html
<ul *ngIf="flats.length">
  <li *ngFor="let flat of flats">
    <img [src]="flat.image" width="320" height="240">
    <a routerLink="/flats/{{ flat.id }}" routerLinkActive="active">{{ flat.name }}</a>
    <app-stars ([value])="flat.stars"></app-stars>
  </li>
</ul>
```

The audit reports `a11y/img-alt`, `angular/banana-in-box`, `angular/router-aria-current`, `angular/control-flow`. A person or the agent checks `angular/computed-not-effect`.

## Good

```html src/app/flats.component.html
@for (flat of flats(); track flat.id) {
  <article>
    <img [ngSrc]="flat.image" [alt]="flat.imageText" width="320" height="240">
    <h2><a [routerLink]="['/flats', flat.id]" routerLinkActive="active" ariaCurrentWhenActive="page">{{ flat.name }}</a></h2>
    <app-stars [(value)]="flat.stars" />
  </article>
} @empty {
  <p>No flat is free now. Leave your number and we call you.</p>
}
```

## Why

- `*ngIf` and `*ngFor` are deprecated since Angular 20. `@for` asks for `track`, and with the id Angular moves rows instead of making them again.
- `([value])` is a banana outside the box: Angular reads it as an event with a strange name.
- `NgOptimizedImage` with `ngSrc` sets sizes, priority and lazy loading.
- `@empty` answers the question that an empty page leaves open.

## Checklist

- [ ] `npx ng build` prints no warning.
- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no finding under `angular/`.
- [ ] The counter of free flats is a `computed`, not a value set in an `effect`.
- [ ] With a screen reader, the link of the current page is announced as such.
