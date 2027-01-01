# Worked example: words on buttons and in errors

The task: "Write the texts for uploading an invoice."

## Bad

```html
<style>
  .modal { max-width: 24rem; margin: 0 auto; padding: 32px; border-radius: 24px; background: #ffffff; box-shadow: 0 20px 60px rgb(0 0 0 / 20%); font-family: Inter, system-ui, sans-serif; text-align: center; }
  .modal i { display: grid; place-items: center; width: 64px; height: 64px; margin: 0 auto; border-radius: 50%; background: #fee2e2; font-size: 28px; font-style: normal; }
  .modal p { color: #6b7280; }
  .modal button { padding: 12px 28px; border: 0; border-radius: 999px; background: #6366f1; color: #ffffff; font: inherit; }
</style>
<div class="modal">
  <i>😢</i>
  <h3>Oops! Something went wrong</h3>
  <p>An error occurred (ERR_413). For more information <a href="/help/invoices">click here</a>.</p>
  <button type="button">OK</button>
  <button type="button">Submit</button>
</div>
```

The audit reports `a11y/contrast-literal`, `a11y/link-text`, `css/rem-units`. A person or the agent checks `ux/plain-errors`, `ux/button-verb`.

## Good

```html
<style>
  .upload { --ink: #20242c; --quiet: #59616e; --line: #d8dce2; --bad: #a11d1d; --act: #22427c; max-width: 38rem; padding: 1.5rem; background: #ffffff; color: var(--ink); font: 1rem/1.5 "Hanken Grotesk", system-ui, sans-serif; }
  .upload h3 { margin: 0 0 1rem; font-size: 1.5rem; line-height: 1.2; }
  .file { border: 1px solid var(--bad); }
  .file > div { display: flex; justify-content: space-between; gap: 1rem; padding: 0.875rem 1rem; border-bottom: 1px solid var(--line); }
  .file span { color: var(--quiet); white-space: nowrap; }
  .file section { padding: 1rem; }
  .file h4 { margin: 0 0 0.25rem; color: var(--bad); font-size: 1.0625rem; }
  .file p { margin: 0 0 1rem; }
  .file ol { margin: 0 0 1.25rem; padding-inline-start: 1.25rem; }
  .acts { display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem 1.25rem; }
  .acts button { min-height: 2.75rem; padding: 0 1.125rem; border: 0; border-radius: 0.25rem; background: var(--act); color: #ffffff; font: inherit; font-weight: 700; }
  .acts a { color: var(--act); font-weight: 600; }
  .upload small { display: block; margin-top: 1rem; color: var(--quiet); font-size: 0.875rem; }
</style>
<div class="upload">
  <h3>Send us your invoice</h3>
  <div class="file">
    <div><b>invoice-january.pdf</b><span>14 MB</span></div>
    <section role="alert"><h4>The file is 4 MB too large</h4>
      <p>We take files up to 10 MB. Nothing was sent. Most scans get small enough when you:</p>
      <ol><li>scan in black and white, not in colour,</li><li>choose 150 dpi.</li></ol>
      <div class="acts"><button type="button">Choose another file</button><a href="/help/smaller-pdf">How to make a PDF smaller</a></div></section>
  </div>
  <small>If you call us, give this number: 413-0871.</small>
</div>
```

## Why

- An error is read by somebody who wants to finish something. It says what is wrong and what helps, with numbers.
- The message stands at the file it is about. A window in the middle hides the place where the work goes on.
- The code helps support, so it stays, in small letters at the end.
- "Click here" says nothing in a list of links, and on a phone nobody clicks.
- A button says what happens after it: a verb and a thing.
- A sad face and "Oops" make light of somebody else's lost time.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `a11y/link-text`.
- [ ] Read only the buttons and links: the story is still clear.
- [ ] One thing has one name everywhere: not invoice here and document there.
- [ ] Read it aloud. What you would not say to a person across the table is rewritten.
