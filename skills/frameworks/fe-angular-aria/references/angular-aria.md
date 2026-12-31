# Angular Aria reference

Depth for `fe-angular-aria`. Checked 2026-12-31 with @angular/aria 22.3.

## What to take

| Need | Take |
| --- | --- |
| Choose one of a few, standard look | `<select>` |
| Show and hide a part of the page | `<details>` |
| A Material look | Angular Material |
| A dialog or a tooltip | `<dialog>`, `popover`, or the CDK |
| A list, tree, grid, toolbar, menu or tabs with your look | Angular Aria |

## Listbox [ui/angular-aria-name]

```ts
import { Component, signal } from '@angular/core'
import { Listbox, Option } from '@angular/aria/listbox'

@Component({ selector: 'app-sizes', imports: [Listbox, Option], templateUrl: './sizes.component.html' })
export class Sizes {
  readonly sizes = [{ id: 's', name: 'Small' }, { id: 'm', name: 'Medium' }]
  readonly chosen = signal<string[]>([])
}
```

```html
<h3 id="size-title">Size</h3>
<ul ngListbox aria-labelledby="size-title" [(value)]="chosen">
  @for (size of sizes; track size.id) {
    <li ngOption [value]="size.id" [label]="size.name">{{ size.name }}</li>
  }
</ul>
```

`label` is what typing a letter searches. With an icon or a price inside the option it cannot be guessed from the text.

## Selection and focus

| Input | Meaning |
| --- | --- |
| `selectionMode="follow"` | the arrow chooses at once; good when the choice is cheap |
| `selectionMode="explicit"` | the arrow moves, Enter or Space chooses; use it when choosing loads something |
| `multi` | several options |
| `focusMode="activedescendant"` | focus stays in the field, for a list under a combobox |

## Autocomplete

```html
<div #origin>
  <input ngCombobox #combobox="ngCombobox" aria-label="Country" [(value)]="query" [(expanded)]="open" />
</div>
<ng-template [cdkConnectedOverlay]="{ origin, usePopover: 'inline', matchWidth: true }" [cdkConnectedOverlayOpen]="open()">
  <ng-template ngComboboxPopup [combobox]="combobox">
    <ul ngListbox ngComboboxWidget #list="ngListbox" focusMode="activedescendant" selectionMode="explicit"
        [activeDescendant]="list.activeDescendant()" [(value)]="chosen">
      @for (country of found(); track country.code) {
        <li ngOption [value]="country.code" [label]="country.name">{{ country.name }}</li>
      }
    </ul>
  </ng-template>
</ng-template>
<p aria-live="polite" class="visually-hidden">{{ found().length ? '' : 'No country found for ' + query() }}</p>
```

The list is filtered by you, in a `computed`. The live region says what a person who does not see the list would miss.

## Styles

```css
[ngOption][data-active='true'] { background: var(--soft); }
[ngOption][aria-selected='true'] { font-weight: 600; }
[ngOption][aria-selected='true']::after { content: '✓'; }
```

## Tests

Use the harness: `const list = await loader.getHarness(ListboxHarness)`. It presses keys as a person does and does not depend on your classes.

## Sources

- Angular Aria, Overview: https://angular.dev/guide/aria/overview
- Angular Aria, Listbox: https://angular.dev/guide/aria/listbox
- Angular Aria, Combobox: https://angular.dev/guide/aria/combobox
- Angular CDK, Overlay: https://material.angular.dev/cdk/overlay/overview
- WAI-ARIA Authoring Practices, Listbox: https://www.w3.org/WAI/ARIA/apg/patterns/listbox/
