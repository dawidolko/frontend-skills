# Worked example: the first minute in an app

The task: "Welcome new people to the shift planner."

## Bad

```html
<style>
  .welcome { max-width: 26rem; margin: 0 auto; padding: 40px 32px; border-radius: 28px; background: linear-gradient(160deg, #eef2ff, #fae8ff); font-family: Inter, system-ui, sans-serif; text-align: center; }
  .welcome i { font-size: 56px; font-style: normal; }
  .welcome p { color: #6b7280; }
  .dots span { display: inline-block; width: 8px; height: 8px; margin: 3px; border-radius: 50%; background: #c7d2fe; }
  .welcome button { width: 100%; padding: 14px; border: 0; border-radius: 999px; background: #6366f1; color: #ffffff; font: inherit; }
</style>
<div class="welcome">
  <i>🚀</i>
  <h3>Welcome aboard!</h3>
  <p>We are thrilled to have you. Let us take a quick tour of our amazing features.</p>
  <div class="dots"><span></span><span></span><span></span><span></span><span></span></div>
  <button type="button">Next</button>
</div>
<script>
  window.addEventListener('load', () => Notification.requestPermission())
</script>
```

The audit reports `a11y/contrast-literal`, `css/rem-units`. A person or the agent checks `ux/first-run`, `ux/permission-on-gesture`.

## Good

```html
<style>
  .first { --paper: #ffffff; --ink: #1c2321; --quiet: #57625e; --line: #d6dcd9; --act: #0e5a63; --soft: #dcecee; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.5fr); max-width: 56rem; background: var(--paper); color: var(--ink); font: 1rem/1.45 "Figtree", system-ui, sans-serif; }
  .steps { padding: 1.5rem; background: #f0f4f3; }
  .first h3 { margin: 0 0 1rem; font-size: 1.5rem; line-height: 1.2; letter-spacing: -0.01em; }
  .steps ol { margin: 0; padding: 0; list-style: none; }
  .steps li { padding: 0.75rem 0; border-top: 1px solid var(--line); color: var(--quiet); }
  .steps b { display: block; color: var(--ink); }
  .steps .done b { font-weight: 500; text-decoration: line-through; }
  .steps button { min-height: 2.75rem; margin-top: 0.75rem; padding: 0 1.125rem; border: 0; border-radius: 0.375rem; background: var(--act); color: var(--paper); font: inherit; font-weight: 700; }
  .sample { padding: 1.5rem; }
  .sample p { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0.25rem 1rem; margin: 0 0 0.75rem; color: var(--quiet); }
  .sample p button { padding: 0; border: 0; background: none; color: var(--act); font: inherit; font-weight: 600; text-decoration: underline; }
  .sample table { width: 100%; border-collapse: collapse; table-layout: fixed; font-size: 0.875rem; }
  .sample :is(th, td) { height: 2.75rem; padding: 0.1875rem; border-bottom: 1px solid var(--line); text-align: start; }
  .sample td b { display: block; padding: 0.375rem 0.25rem; background: var(--soft); font-weight: 600; text-align: center; }
  .sample td .late { background: var(--act); color: var(--paper); }
  @media (max-width: 42rem) { .first { grid-template-columns: minmax(0, 1fr); } }
</style>
<div class="first">
  <section class="steps" aria-labelledby="go"><h3 id="go">Your first rota in three steps</h3>
    <ol><li class="done"><b>Name the place</b>Kawa na Rynku</li>
      <li><b>Add the people who work there</b>Names are enough. They get nothing until you publish.<br><button type="button">Add people</button></li>
      <li><b>Say when you open</b>We fill the week, you correct it.</li></ol></section>
  <section class="sample" aria-label="Example week"><p><span>An example week with made-up people</span><button type="button">Remove the example</button></p>
    <table><thead><tr><th scope="col">Who</th><th scope="col">Mon</th><th scope="col">Tue</th><th scope="col">Wed</th><th scope="col">Thu</th><th scope="col">Fri</th></tr></thead>
      <tbody><tr><th scope="row">Kasia</th><td><b>7–15</b></td><td><b>7–15</b></td><td></td><td></td><td><b>7–15</b></td></tr>
        <tr><th scope="row">Olek</th><td></td><td><b class="late">12–20</b></td><td><b class="late">12–20</b></td><td><b>7–15</b></td><td></td></tr>
        <tr><th scope="row">Maja</th><td><b class="late">12–20</b></td><td></td><td><b>7–15</b></td><td><b class="late">12–20</b></td><td><b class="late">12–20</b></td></tr></tbody></table></section>
</div>
```

## Why

- A tour explains things that nobody wants to do yet. An example week shows what a finished one looks like and can be touched.
- The three steps are real work that stays, and the first is done already. Five dots only count the pages until one is free.
- One step has a button: the next one. The line below it removes a fear, because nobody is written to yet.
- A question for notifications before anybody knows what they are for is refused, and the browser does not let you ask again. It comes after the first published week.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports nothing for the start of the app.
- [ ] From the first page to the first useful result: count the steps, and leave out one.
- [ ] Everything can be skipped, and what was skipped can be found later.
- [ ] Example data is marked and can be removed with one click.
