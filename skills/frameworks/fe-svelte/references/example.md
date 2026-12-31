# Worked example: a counter of characters

The task: "Show how many characters are left, and send with Ctrl and Enter."

## Bad

```svelte
<script>
  export let max = 280
  let text = ''
  let left = $state(280)
  $effect(() => {
    left = max - text.length
  })
  $effect(() => {
    window.addEventListener('keydown', send)
  })
</script>

<textarea bind:value={text}></textarea>
<div on:click={send}>Send ({left})</div>
```

The audit reports `a11y/input-label`, `a11y/no-click-on-static`, `svelte/derived-not-effect`, `svelte/no-legacy-syntax`, `svelte/window-events`. A person or the agent checks `a11y/status-message-live`.

## Good

```svelte
<script>
  let { max = 280, onsend } = $props()
  let text = $state('')
  let left = $derived(max - text.length)
  const send = () => left >= 0 && onsend(text)
  const keys = (event) => event.key === 'Enter' && event.ctrlKey && send()
</script>

<label for="message">Message</label>
<textarea id="message" bind:value={text} onkeydown={keys} aria-describedby="left"></textarea>
<p id="left">{left} characters left</p>
<button type="button" onclick={send} disabled={left < 0}>Send</button>
```

## Why

- `export let` and `on:click` are the syntax of Svelte 4. A file with runes does not take them.
- `left` follows from the text. As an effect it was wrong until the next round and could be changed by somebody else.
- The listener on `window` was never removed, so each visit to the page added one more. On the field itself it needs no cleaning.
- A `div` cannot be reached with Tab.

## Checklist

- [ ] `npx svelte-check` prints no error and no warning about accessibility.
- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no finding under `svelte/`.
- [ ] Each `$effect` touches something outside Svelte, and gives back a function that cleans up.
- [ ] What can be calculated uses `$derived`.
