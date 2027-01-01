# Worked example: a card with one thing to do

The task: "Make a nicer card for our workshop on chairs." The first version is what comes out when nobody decides.

## Bad

```html
<style>
  .card { max-width: 26rem; margin: 0 auto; padding: 32px; border-radius: 24px; background: linear-gradient(135deg, #6366f1, #a855f7); box-shadow: 0 20px 40px rgb(99 102 241 / 40%); color: #ffffff; font-family: Inter, system-ui, sans-serif; text-align: center; }
  .badge { display: inline-block; padding: 4px 12px; border-radius: 999px; background: rgb(255 255 255 / 20%); font-size: 12px; font-weight: 700; }
  .card h3 { margin: 13px 0; font-size: 28px; }
  .perks { display: flex; gap: 8px; margin: 20px 0; }
  .perks span { flex: 1; padding: 12px 4px; border-radius: 16px; background: rgb(255 255 255 / 15%); font-size: 13px; }
  .card button { padding: 12px 24px; border: 0; border-radius: 999px; background: #ffffff; color: #4f46e5; font: inherit; font-weight: 700; }
</style>
<div class="card">
  <span class="badge">NEW ✨</span>
  <h3>Unlock your creative potential</h3>
  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
  <div class="perks"><span>🔨<br>Hands-on</span><span>🚀<br>Fast</span><span>💜<br>Fun</span></div>
  <button type="button">Get started</button>
  <button type="button">Learn more</button>
</div>
```

The audit reports `css/rem-units`, `design/placeholder-copy`. A person or the agent checks `design/one-primary`, `design/own-direction`.

## Good

```html
<style>
  .event { --paper: #ffffff; --ink: #17211d; --quiet: #55625c; --line: #d5dcd9; --act: #14593f; display: grid; grid-template-columns: 10.5rem minmax(0, 1fr); max-width: 46rem; border: 1px solid var(--line); background: var(--paper); color: var(--ink); font: 1rem/1.5 "Hanken Grotesk", system-ui, sans-serif; }
  .event-day { display: flex; flex-direction: column; justify-content: space-between; gap: 2rem; padding: 1.25rem; background: var(--act); color: var(--paper); font-weight: 600; line-height: 1.35; }
  .event-day b { display: block; margin-bottom: 0.25rem; font-size: 5rem; font-weight: 700; line-height: 0.8; letter-spacing: -0.05em; }
  .event-text { padding: 1.5rem; }
  .event h3 { margin: 0 0 0.5rem; font-size: 1.75rem; line-height: 1.15; letter-spacing: -0.02em; text-wrap: balance; }
  .event p { margin: 0; max-width: 46ch; }
  .seats { display: flex; gap: 0.25rem; margin: 1.5rem 0 0.375rem; }
  .seats i { width: 1.5rem; height: 0.5rem; background: var(--act); }
  .seats .taken { background: var(--line); }
  .event .left { color: var(--quiet); font-size: 0.875rem; }
  .book { display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem 1.25rem; margin-top: 1.5rem; padding-top: 1.25rem; border-top: 1px solid var(--line); }
  .book b { margin-inline-end: auto; font-size: 1.25rem; }
  .book a { color: var(--act); font-weight: 600; text-underline-offset: 0.2em; }
  .book .button { padding: 0.75rem 1.25rem; border-radius: 0.25rem; background: var(--act); color: var(--paper); text-decoration: none; }
  .book .button:hover { background: #0c4029; }
  @media (max-width: 34rem) { .event { grid-template-columns: minmax(0, 1fr); } .event-day { flex-direction: row; align-items: end; } }
</style>
<article class="event">
  <div class="event-day"><span><b>21</b>January</span><span>Thursday<br>18:00 to 21:00</span></div>
  <div class="event-text">
    <h3>Mend a chair in one evening</h3>
    <p>Bring a chair with a loose leg or a torn seat. We have the glue, the clamps and somebody who has done it before.</p>
    <div class="seats" aria-hidden="true"><i class="taken"></i><i class="taken"></i><i class="taken"></i><i class="taken"></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
    <p class="left">6 of 10 places left</p>
    <div class="book"><b>80 zł</b><a href="/workshops/chairs">What you will learn</a><a class="button" href="/workshops/chairs#book">Book a place</a></div>
  </div>
</article>
```

## Why

- Somebody who wants to come asks when, how much and whether there is room. The card answers in that order; "Unlock your potential" answers nothing.
- The date is the biggest thing because it decides whether anybody comes. It is also the only decoration.
- Two equal buttons make the reader choose. One is filled, the other is a link.
- The ten marks show what the sentence says: six places are left. A picture that carries a fact is worth its space, a rocket is not.
- Violet on a big radius with a glow is the look of a generated page. One dark green, used for the date, the places and the button, holds this card together.
- The spaces are steps of one scale. The old 13 px belonged to nothing.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills review` names none of the stock signs.
- [ ] Squint: one thing stands out, and it is the one that matters.
- [ ] Every number, name and date on the page is real or clearly a sample.
- [ ] Three existing screens of the project were opened first, and the card looks related to them.
