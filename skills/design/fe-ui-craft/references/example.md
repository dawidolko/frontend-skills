# Worked example: a card with one thing to do

The task: "Make a nicer card for our workshop on chairs." The first version is what comes out when nobody decides.

## Bad

```html
<style>
  .card { padding: 24px; border-radius: 24px; background: linear-gradient(135deg, #6366f1, #a855f7); }
  .card h3 { margin-bottom: 13px; }
</style>
<div class="card">
  <span class="badge">NEW ✨</span>
  <h3>Unlock your creative potential</h3>
  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
  <button type="button" class="primary">Get started</button>
  <button type="button" class="primary">Learn more</button>
</div>
```

The audit reports `design/placeholder-copy`. A person or the agent checks `design/one-primary`, `design/own-direction`.

## Good

```html
<style>
  .card { padding: 1.5rem; border: 1px solid #cfc6b8; border-radius: 0.5rem; background: #fffaf2; color: #2b2420; }
  .card h3 { margin: 0 0 0.5rem; font-size: 1.375rem; }
  .card .button { background: #7a2e12; color: #ffffff; }
</style>
<div class="card">
  <h3>Mend a chair in one evening</h3>
  <p>Thursday, 21 January, 18:00. Bring the chair, we have the glue. 6 places, 80 zł.</p>
  <a class="button" href="/workshops/chairs#book">Book a place</a>
  <a href="/workshops/chairs">What you will learn</a>
</div>
```

## Why

- Somebody who wants to come asks when, how much and whether there is room. The text answers that; "Unlock your potential" answers nothing.
- Two equal buttons make the reader choose. One is filled, the other is a link.
- Violet to blue on a big radius is the look of a generated page. The colours here come from wood and paper, because the workshop does.
- The spaces are steps of one scale: 0.5, 1.5. The old 13 px belonged to nothing.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills review` names none of the stock signs.
- [ ] Squint: one thing stands out, and it is the one that matters.
- [ ] Every number, name and date on the page is real or clearly a sample.
- [ ] Three existing screens of the project were opened first, and the card looks related to them.
