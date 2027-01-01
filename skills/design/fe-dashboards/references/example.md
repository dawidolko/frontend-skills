# Worked example: a start page for the morning

The task: "Make a dashboard for the workshop."

## Bad

```html
<style>
  .kpis { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; padding: 24px; background: #0b0b14; color: #ffffff; font-family: Inter, system-ui, sans-serif; }
  .kpis > div { padding: 20px; border: 1px solid #2a2a3d; border-radius: 20px; background: #16162a; }
  .kpis span { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 12px; background: #4c1d95; }
  .kpis b { display: block; font-size: 28px; }
  .kpis small { color: #34d399; }
</style>
<div class="kpis">
  <div><span>💰</span>Revenue<b>12,430</b><small>↑ 12.5%</small></div>
  <div><span>👥</span>Users<b>1,204</b><small>↑ 8.2%</small></div>
  <div><span>📈</span>Conversion<b>3.2 %</b><small>↑ 1.1%</small></div>
  <div><span>⚡</span>Sessions<b>8,911</b><small>↑ 4.7%</small></div>
</div>
```

The audit reports `css/rem-units`. A person or the agent checks `design/kpi-context`, `ux/refresh-in-place`.

## Good

```html
<style>
  .day { --ink: #1b1f27; --quiet: #5a6270; --line: #d9dde3; --mark: #a3330b; --bar: #35567d; display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); gap: 1.5rem 2.5rem; max-width: 56rem; padding: 1.5rem; background: #ffffff; color: var(--ink); font: 1rem/1.45 "IBM Plex Sans", system-ui, sans-serif; }
  .day header { grid-column: 1 / -1; display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 0.25rem 1rem; }
  .day h2 { margin: 0; font-size: 1.625rem; line-height: 1.2; letter-spacing: -0.015em; }
  .day h3 { margin: 0 0 0.5rem; font-size: 1rem; }
  .day a { color: var(--bar); }
  .day .todo a { color: inherit; }
  .day p { margin: 0; color: var(--quiet); font-size: 0.9375rem; }
  .todo { margin: 0; padding: 0; border-top: 2px solid var(--ink); list-style: none; }
  .todo li { border-bottom: 1px solid var(--line); }
  .todo a { display: grid; grid-template-columns: 2.5rem minmax(0, 1fr); gap: 0.75rem; align-items: baseline; padding: 0.75rem 0; color: inherit; text-decoration: none; }
  .todo a:hover b { text-decoration: underline; }
  .todo strong { color: var(--mark); font-size: 1.625rem; line-height: 1; text-align: end; font-variant-numeric: tabular-nums; }
  .todo b { display: block; }
  .todo small { color: var(--quiet); font-size: 0.9375rem; }
  .goal { margin: 0; border-top: 2px solid var(--ink); }
  .goal div { padding: 0.75rem 0; border-bottom: 1px solid var(--line); }
  .goal dt { display: flex; justify-content: space-between; gap: 1rem; }
  .goal dt b { font-variant-numeric: tabular-nums; }
  .goal dd { margin: 0; color: var(--quiet); font-size: 0.9375rem; }
  .track { position: relative; height: 0.625rem; margin: 0.5rem 0; background: linear-gradient(90deg, var(--bar) var(--now), #e6e9ed 0); }
  .track::after { content: ""; position: absolute; inset: -0.1875rem auto -0.1875rem var(--aim); width: 2px; background: var(--ink); }
  @media (max-width: 40rem) { .day { grid-template-columns: minmax(0, 1fr); } }
</style>
<div class="day">
  <header><h2>Thursday, 14 January</h2><p>Counted at 8:02. <a href="/">Count again</a></p></header>
  <section aria-labelledby="now"><h3 id="now">Waiting for you</h3>
    <ul class="todo">
      <li><a href="/repairs?late=1"><strong>2</strong><span><b>Repairs past their date</b><small>The oak chair for Ewa Lis is four days late</small></span></a></li>
      <li><a href="/stock?low=1"><strong>3</strong><span><b>Materials that end this week</b><small>Bone glue, linen thread, 40 mm screws</small></span></a></li>
      <li><a href="/quotes?open=1"><strong>5</strong><span><b>Quotes without an answer</b><small>The oldest went out on 29 December</small></span></a></li>
    </ul></section>
  <section aria-labelledby="month"><h3 id="month">January so far</h3>
    <dl class="goal">
      <div><dt>Repairs finished <b>31</b></dt><dd><div class="track" style="--now: 62%; --aim: 52%"></div>26 by this day last year</dd></div>
      <div><dt>Days for one repair <b>3.4</b></dt><dd><div class="track" style="--now: 68%; --aim: 80%"></div>We promise 4</dd></div>
    </dl></section>
</div>
```

## Why

- What somebody has to do comes first, and each line leads to the place where it is done.
- A number alone is not good or bad. The mark on the bar is last year or the promise, and the line below says so.
- "Users" and "Conversion" are in the first version because dashboards have them. Nobody in the workshop decides anything with them.
- Four equal boxes say that four things matter equally. Here a wide list and two small measures show what comes first.
- The time of the last count answers the question whether the number can be trusted.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports nothing for the page.
- [ ] For each number: who does what differently when it changes? Without an answer it goes.
- [ ] New data does not move what somebody is reading.
- [ ] Chosen filters are visible and in the address.
