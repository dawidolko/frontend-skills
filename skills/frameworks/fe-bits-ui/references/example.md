# Worked example: a menu on a button of your own

The task: "Use our own Button as the trigger of a menu, with Bits UI."

## Bad

```svelte
<script>
  import { DropdownMenu } from 'bits-ui'
  import Button from '$lib/Button.svelte'
</script>

<DropdownMenu.Root>
  <DropdownMenu.Trigger>
    {#snippet child()}
      <Button>Options</Button>
    {/snippet}
  </DropdownMenu.Trigger>
  <DropdownMenu.Content>
    <DropdownMenu.Item>Rename</DropdownMenu.Item>
  </DropdownMenu.Content>
</DropdownMenu.Root>
```

The audit reports `ui/bits-child-props`.

## Good

```svelte
<script>
  import { DropdownMenu } from 'bits-ui'
  import Button from '$lib/Button.svelte'

  let { onrename } = $props()
</script>

<DropdownMenu.Root>
  <DropdownMenu.Trigger>
    {#snippet child({ props })}
      <Button {...props}>Options</Button>
    {/snippet}
  </DropdownMenu.Trigger>
  <DropdownMenu.Portal>
    <DropdownMenu.Content sideOffset={8}>
      <DropdownMenu.Item onSelect={onrename}>Rename</DropdownMenu.Item>
    </DropdownMenu.Content>
  </DropdownMenu.Portal>
</DropdownMenu.Root>
```

## Why

- `child` hands over the click, the keys, the id and `aria-expanded` in `props`. Not spread, the button looks right and does nothing.
- `Button` has to pass the rest of its props to the real `button`, or they are lost one step later.
- `Portal` keeps the menu from being cut off by a parent.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `ui/bits-child-props`.
- [ ] The trigger has `aria-expanded` in the inspector, and it changes.
- [ ] Down opens the menu, letters jump to an item, Escape returns the focus.
- [ ] The styles use `data-state` and `data-highlighted`.
