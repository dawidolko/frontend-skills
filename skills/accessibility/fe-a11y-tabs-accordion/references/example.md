# Worked example: questions that open their answers

The task: "Show six questions; a click opens the answer."

## Bad

```html
<div class="faq">
  <div class="question" onclick="toggle(1)">Can I return a lamp?</div>
  <div class="answer" id="a1">Within 30 days, in its box.</div>
</div>
```

The audit reports `a11y/no-click-on-static`, `js/no-inline-handlers`. A person or the agent checks `a11y/accordion-header`.

## Good

```html
<div class="faq">
  <details name="faq">
    <summary><h3>Can I return a lamp?</h3></summary>
    <p>Within 30 days, in its box.</p>
  </details>
</div>
```

## Why

- `details` and `summary` bring the keyboard, the state and the search of the page: the browser opens an answer when it finds a word in it.
- The heading inside `summary` keeps the questions in the outline that screen reader users jump through.
- The same `name` on every `details` leaves one open at a time, with no script.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `a11y/no-click-on-static`.
- [ ] Tab stops on every question once, and Enter and Space open it.
- [ ] Search the page for a word of a closed answer: it opens.
- [ ] Use tabs instead only when the parts are alternatives of one view and few enough for one line.
