# Worked example: words on buttons and in errors

The task: "Write the texts for uploading an invoice."

## Bad

```html
<p>An error occurred (ERR_413).</p>
<p>For more information about our invoices <a href="/help/invoices">click here</a>.</p>
<button type="button">Submit</button>
<button type="button">OK</button>
```

The audit reports `a11y/link-text`. A person or the agent checks `ux/plain-errors`, `ux/button-verb`.

## Good

```html
<p>The file has 14 MB and the limit is 10 MB. Save the invoice as a smaller PDF and send it again.</p>
<p><a href="/help/invoices">How to make a PDF smaller</a></p>
<button type="button">Send the invoice</button>
<button type="button">Choose another file</button>
```

## Why

- An error is read by somebody who wants to finish something. It says what is wrong and what helps, with numbers.
- The code helps support. It belongs in the log, or in small letters below.
- "Click here" says nothing in a list of links, and on a phone nobody clicks.
- A button says what happens after it: a verb and a thing.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `a11y/link-text`.
- [ ] Read only the buttons and links: the story is still clear.
- [ ] One thing has one name everywhere: not invoice here and document there.
- [ ] Read it aloud. What you would not say to a person across the table is rewritten.
