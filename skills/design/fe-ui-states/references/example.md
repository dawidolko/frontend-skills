# Worked example: a list of messages in every state

The task: "Show the messages of a customer." Only the case with data was designed.

## Bad

```html
<style>
  .box { display: inline-grid; place-items: center; width: 200px; height: 150px; margin: 6px; border-radius: 20px; background: #ffffff; box-shadow: 0 8px 24px rgb(0 0 0 / 10%); color: #9ca3af; font-family: Inter, system-ui, sans-serif; }
  .spinner { width: 40px; height: 40px; border: 4px solid #e5e7eb; border-top-color: #6366f1; border-radius: 50%; }
  .box button { border: 0; border-radius: 999px; background: #ef4444; color: #ffffff; }
</style>
<div class="box"><div class="spinner"></div></div>
<div class="box">No data 🤷</div>
<div class="box">Error ❌</div>
<div class="box">Hello! Where is my chair? <button type="button" onclick="confirm('Are you sure?')">Delete</button></div>
```

The audit reports `a11y/contrast-literal`, `js/no-inline-handlers`. A person or the agent checks `ux/loading-state`, `ux/empty-state`, `ux/error-recovery`, `ux/success-feedback`, `ux/confirm-destructive`.

## Good

```html
<style>
  .states { --paper: #ffffff; --ink: #1e2226; --quiet: #5b636b; --line: #d8dde1; --act: #1c5d4a; --bad: #9c2116; display: grid; grid-template-columns: repeat(auto-fit, minmax(19rem, 1fr)); gap: 1rem; max-width: 52rem; color: var(--ink); font: 1rem/1.45 "Hanken Grotesk", system-ui, sans-serif; }
  .inbox { min-height: 15rem; border: 1px solid var(--line); background: var(--paper); }
  .inbox h3 { margin: 0; padding: 0.875rem 1.125rem; border-bottom: 1px solid var(--line); font-size: 1.0625rem; }
  .inbox > div, .inbox li { padding: 1.125rem; }
  .inbox ul { margin: 0; padding: 0; list-style: none; }
  .inbox li { display: grid; grid-template-columns: 1fr auto; gap: 0 1rem; border-bottom: 1px solid var(--line); }
  .inbox li p { grid-column: 1 / -1; }
  .inbox p { margin: 0; }
  .inbox :is(small, .quiet) { color: var(--quiet); font-size: 0.9375rem; }
  .inbox h4 { margin: 0 0 0.25rem; font-size: 1.1875rem; }
  .inbox .bad { color: var(--bad); }
  .inbox button { min-height: 2.5rem; margin-top: 1rem; padding: 0 1rem; border: 1px solid var(--act); border-radius: 0.25rem; background: var(--paper); color: var(--act); font: inherit; font-weight: 700; }
  .wait i { display: block; height: 0.875rem; margin-bottom: 0.625rem; background: #e7ebee; }
  .wait i:nth-child(3n + 1) { width: 40%; }
  .wait i:nth-child(3n) { width: 75%; margin-bottom: 2rem; }
  .inbox .undo { display: flex; align-items: center; justify-content: space-between; padding: 0.625rem 1.125rem; background: var(--ink); color: var(--paper); }
  .inbox .undo button { min-height: 2.25rem; margin: 0; padding: 0; border: 0; background: none; color: var(--paper); text-decoration: underline; }
</style>
<div class="states">
  <section class="inbox" aria-label="While it loads"><h3>Messages</h3><div class="wait" role="status" aria-label="Loading your messages"><i></i><i></i><i></i><i></i><i></i><i></i></div></section>
  <section class="inbox" aria-label="Before the first one"><h3>Messages</h3><div><h4>Nobody has written yet</h4><p>When a customer asks about an order, the question comes here and to your phone.</p><button type="button">Send yourself a test message</button></div></section>
  <section class="inbox" aria-label="When it fails"><h3>Messages</h3><div role="alert"><h4 class="bad">The messages did not load</h4><p>They are safe on our side. Your connection broke at 14:02.</p><button type="button">Load them again</button></div></section>
  <section class="inbox" aria-label="With messages"><h3>Messages, 2</h3><ul><li><b>Ewa Lis</b><small>9:40</small><p class="quiet">Can I collect the chair on Saturday?</p></li><li><b>Hotel Orzeł</b><small>Tuesday</small><p class="quiet">We need an invoice for a new company.</p></li></ul><p class="undo" role="status">Message deleted <button type="button">Bring it back</button></p></section>
</div>
```

## Why

- The frame and the heading stay the same in all four, so the page does not jump when the state changes.
- Grey lines in the shape of a message say what is coming. A spinner only says wait.
- "No data" is a fact for the programmer. The empty state says how the first message will come here, and offers to try it.
- An error says what happened, what is not lost and what to do now.
- "Are you sure?" is answered with yes without reading. Undo helps also the one who clicked by mistake.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `js/no-native-dialogs`.
- [ ] Seen with a slow network, with the network off, with no data, with one item and with two hundred.
- [ ] Nothing jumps when the data arrives.
- [ ] What cannot be undone is confirmed with the name of the thing that will be lost.
