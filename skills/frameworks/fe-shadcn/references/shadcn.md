# shadcn/ui reference

Depth for `fe-shadcn`. Checked 2026-12-30 with the CLI `shadcn` 4.24; look at `npx shadcn@latest --help` when a flag is refused.

## Commands

| Command | Use |
| --- | --- |
| `init` | create `components.json`; `-b base` or `-b radix` chooses the base |
| `info` | framework, versions, aliases, installed components |
| `add dialog` | write the component and install its packages |
| `add dialog --diff` | compare your file with the current one |
| `docs dialog` | addresses of the documentation and examples |
| `search`, `view` | look into registries before adding |

Third-party registries send code into your repository. Read it like a pull request from a stranger.

## Base UI or Radix

| | Base UI | Radix |
| --- | --- | --- |
| Status in shadcn/ui | default since July 2026 | supported, not deprecated |
| Composition | `render={<a href="/x" />}` | `asChild` with one child |
| Open state | `data-open`, `data-closed` | `data-state="open"` |

Moving is a project of its own: one component at a time, keyboard tests after each.

## Theme

```css
:root {
  --radius: 0.375rem;
  --background: oklch(0.99 0.004 95);
  --foreground: oklch(0.24 0.02 60);
  --primary: oklch(0.42 0.09 155);
  --primary-foreground: oklch(0.98 0.01 155);
}
```

- Each colour has a partner `-foreground`; check the pair with `frontend-skills contrast`.
- `--border` and `--input` need 3:1 where a line is the only sign of a control.
- Chart, sidebar and ring colours are part of the theme too.
- Fonts: one family with character for headings changes more than any new component.

## Variants

```ts
const button = cva('inline-flex items-center justify-center gap-2 rounded-md font-medium focus-visible:outline-2', {
  variants: {
    variant: { primary: 'bg-primary text-primary-foreground', quiet: 'hover:bg-accent', danger: 'bg-destructive text-white' },
    size: { md: 'h-11 px-4', sm: 'h-9 px-3 text-sm', icon: 'size-11' }
  },
  defaultVariants: { variant: 'primary', size: 'md' }
})
```

`cn()` merges classes, and the last one wins. That is for small corrections of layout from outside, not for colours.

## Accessibility per component

| Component | Look at |
| --- | --- |
| Button `size="icon"` | `aria-label`, or a visually hidden text [ui/icon-button-label] |
| Dialog, Sheet, Drawer | Title and Description parts [ui/dialog-title] |
| Command | a label for the field; a dialog around it has a title |
| Tooltip | not for touch; never the only place of information |
| Toast (Sonner) | not for errors that need an action |
| Calendar | a text field beside it |
| Table | caption and `scope`; the parts only style it |
| Chart | text and table beside it: `fe-charts` |
| Field, Form | the error is connected with `aria-describedby` and `aria-invalid` |

## Updating

1. Commit first. Run `add <name> --diff` and read what changed upstream.
2. Fixes of behaviour and accessibility: take them over by hand into your version.
3. Changes of look: only if you want them.
4. A component you rewrote completely moves out of `components/ui`, so nobody overwrites it.

## Sources

- shadcn/ui, CLI: https://ui.shadcn.com/docs/cli
- shadcn/ui, Theming: https://ui.shadcn.com/docs/theming
- shadcn/ui, Changelog: https://ui.shadcn.com/docs/changelog
- Base UI, Composition: https://base-ui.com/react/handbook/composition
- Class Variance Authority: https://cva.style/docs
