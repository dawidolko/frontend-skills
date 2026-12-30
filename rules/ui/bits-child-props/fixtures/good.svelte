<script>
  import { Popover } from 'bits-ui'
</script>

<Popover.Trigger>
  {#snippet child({ props })}
    <button {...props} class="btn">Share</button>
  {/snippet}
</Popover.Trigger>
<Popover.Content>
  {#snippet child({ wrapperProps, props, open })}
    {#if open}<div {...wrapperProps}><div {...props}>Copy link</div></div>{/if}
  {/snippet}
</Popover.Content>
