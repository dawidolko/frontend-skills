# Bits UI reference

Depth for `fe-bits-ui`. Checked 2026-12-30 with Bits UI 2.24 (needs Svelte 5.33 or newer).

## Structure

```svelte
<script lang="ts">
  import { Dialog } from 'bits-ui'
  let open = $state(false)
</script>

<Dialog.Root bind:open>
  <Dialog.Trigger class="button">Rename</Dialog.Trigger>
  <Dialog.Portal>
    <Dialog.Overlay class="overlay" />
    <Dialog.Content class="dialog">
      <Dialog.Title>Rename the folder</Dialog.Title>
      <Dialog.Description>Links to it keep working.</Dialog.Description>
      <Dialog.Close class="button quiet">Cancel</Dialog.Close>
    </Dialog.Content>
  </Dialog.Portal>
</Dialog.Root>
```

## The child snippet [ui/bits-child-props]

```svelte
<Dialog.Trigger>
  {#snippet child({ props })}
    <IconButton {...props} label="Rename" />
  {/snippet}
</Dialog.Trigger>
```

`IconButton` must spread the rest of its props on a real `<button>`. Without that the trigger looks right and does nothing.

## Floating content

```svelte
<Popover.Content forceMount sideOffset={8}>
  {#snippet child({ wrapperProps, props, open })}
    {#if open}
      <div {...wrapperProps}>
        <div {...props} class="panel" transition:fade={{ duration: 120 }}>…</div>
      </div>
    {/if}
  {/snippet}
</Popover.Content>
```

The wrapper carries the position. Classes, padding or a transition on it break the placement.

## State

| Want | Write |
| --- | --- |
| The part keeps the state | nothing |
| Read and write from the page | `bind:open` |
| Decide on each change | `bind:open={() => open, (next) => { if (!dirty) open = next }}` |
| Only listen | `onOpenChange` |

## Styling

- `data-state="open"`, `data-highlighted`, `data-selected`, `data-disabled`, `data-side`.
- Floating parts offer CSS variables for the available size and the size of the trigger; the page of each component lists them.
- A `<style>` block of the parent does not reach the part: pass a class and make the rule `:global()`, or use utilities.

## Symptoms

| Symptom | Cause |
| --- | --- |
| Trigger does nothing | props not spread |
| Popover sits in the corner | `wrapperProps` missing or styled |
| No transition when closing | `forceMount` or `{#if open}` missing |
| Screen reader reads no name | Title missing, or an `id` set inside the snippet |
| Page jumps when a dialog opens | the scrollbar disappears: `scrollbar-gutter: stable` |

shadcn-svelte copies styled wrappers around these parts into your project; the same rules apply to them.

## Sources

- Bits UI, Child snippet: https://bits-ui.com/docs/child-snippet
- Bits UI, Styling: https://bits-ui.com/docs/styling
- Bits UI, State management: https://bits-ui.com/docs/state-management
- Bits UI, Transitions: https://bits-ui.com/docs/transitions
- shadcn-svelte: https://shadcn-svelte.com/docs
- Svelte, Snippets: https://svelte.dev/docs/svelte/snippet
