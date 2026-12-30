# Component library reference

Depth for `fe-component-libraries`. Versions read from the npm registry on 2026-12-30.

## Native first

| Need | Element | Status |
| --- | --- | --- |
| Modal window | `<dialog>` with `showModal()` | Baseline Widely available |
| Menu-like panel, hint | `popover` | Baseline Newly available since January 2025 |
| Position next to the trigger | CSS anchor positioning | Newly available since December 2026 |
| Accordion | `<details name>` | Newly available since September 2024 |
| Choice of a known list | `<select>`, `<datalist>` | everywhere |

A library pays off for menus with submenus, comboboxes, multi-select, date ranges, and when many teams need the same behaviour.

## Which library

| Framework | Library | Notes |
| --- | --- | --- |
| React | Base UI 1.10 (`@base-ui/react`) | wide set: Combobox, Drawer, Toast, Field, Number Field |
| React | Radix 1.10 (`radix-ui`) | in many existing projects; no Combobox |
| React | React Aria Components 1.23 | strong in dates, calendars, drag and drop, languages |
| React, copied code | shadcn/ui 4 | styled source in your repository on Base UI or Radix: `fe-shadcn` |
| Svelte 5 | Bits UI 2.24 | `fe-bits-ui` |
| Vue 3, Nuxt | Reka UI 2.13 | `fe-reka-ui` |
| Solid 2 | Kobalte 2.2 | `fe-kobalte`; Solid 1 needs Kobalte 0.13 |
| Angular | Angular Aria 22 (`@angular/aria`), CDK | directives without styles |
| Several | Ark UI 5 | the same machines for React, Vue, Solid and Svelte |

Ask about any candidate: does it support your framework version, when was the last release, how is it tested with screen readers, what does one dialog cost after tree shaking in your build?

## Composition [ui/as-child-single, ui/base-ui-render]

```tsx
<Menu.Trigger render={<IconButton label="Actions" />} />
<Menu.Trigger render={(props, state) => <button {...props}>{state.open ? 'Close' : 'Open'}</button>} />

<DropdownMenu.Trigger asChild><IconButton label="Actions" /></DropdownMenu.Trigger>
```

The first two lines are Base UI, the last one is Radix. In all of them the inserted component must take a ref and spread the props it receives:

```tsx
export function IconButton({ label, children, ...props }: Props & { ref?: React.Ref<HTMLButtonElement> }) {
  return <button type="button" aria-label={label} {...props}>{children}</button>
}
```

React 19 passes `ref` as a prop; React 18 needs `forwardRef`.

## State attributes

| Library | Examples |
| --- | --- |
| Base UI | `data-open`, `data-closed`, `data-highlighted`, `data-popup-open`, `data-starting-style`, `data-ending-style` |
| Radix, Reka UI, Bits UI | `data-state="open"`, `data-highlighted`, `data-disabled`, `data-side` |
| Kobalte | `data-expanded`, `data-closed`, `data-highlighted`, `data-checked` |

```css
.popup { transition: opacity 150ms, scale 150ms; transform-origin: var(--transform-origin); }
.popup[data-starting-style], .popup[data-ending-style] { opacity: 0; scale: 0.97; }
@media (prefers-reduced-motion: reduce) { .popup { transition: opacity 100ms; } }
```

## Stacking [ui/portal-stacking]

```css
#root { isolation: isolate; }
```

Popups are drawn at the end of `<body>`. When the app has its own stacking context, they are above it, and the order between popups is the order of opening.

## Wrappers [ui/keep-part-structure]

- One file per component. It exports the parts people need, with your class names and defaults.
- Do not swallow handlers: call the one from the props as well.
- Set texts for assistive technology in one place: "Close", "Clear", "Loading".
- Do not fork behaviour in the wrapper; use the part one level lower or report it to the library.

## From Radix to Base UI

Both may live side by side for the time of the move, not longer.

1. List the used parts and find their names in the target (`Content` becomes `Positioner` with `Popup`, `Overlay` becomes `Backdrop`).
2. Replace `asChild` by `render`.
3. Replace selectors on `data-state` by the attributes of the target.
4. Test keyboard and focus of each component before the next one; snapshots do not show this.

## Sources

- Base UI, Composition: https://base-ui.com/react/handbook/composition
- Radix Primitives, Composition: https://www.radix-ui.com/primitives/docs/guides/composition
- React Aria: https://react-aria.adobe.com/
- Angular Aria: https://angular.dev/guide/aria/overview
- Ark UI: https://ark-ui.com/
- MDN, isolation: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/isolation
