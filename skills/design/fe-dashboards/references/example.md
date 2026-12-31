# Worked example: a start page for the morning

The task: "Make a dashboard for the workshop."

## Bad

```html
<div class="kpis">
  <div>Revenue<b>12,430</b></div>
  <div>Users<b>1,204</b></div>
  <div>Conversion<b>3.2 %</b></div>
</div>
<div class="spinner"></div>
```

The audit finds nothing here, because no script can judge it. A person or the agent checks `design/kpi-context`, `ux/refresh-in-place`.

## Good

```html
<h1>Thursday, 14 January</h1>
<section aria-labelledby="now">
  <h2 id="now">Needs you now</h2>
  <ul>
    <li><a href="/repairs/118">Repair 118 is two days late</a></li>
    <li><a href="/stock?low=1">3 materials end this week</a></li>
  </ul>
</section>
<section aria-labelledby="month">
  <h2 id="month">January so far</h2>
  <dl>
    <div><dt>Repairs finished</dt><dd>31, last January 26 by this day</dd></div>
    <div><dt>Average time</dt><dd>3.4 days, the promise is 4</dd></div>
  </dl>
  <p>Updated at 8:02. <a href="/">Refresh</a></p>
</section>
```

## Why

- A number alone is not good or bad. Next to it stands last year or the promise.
- What somebody has to do comes first, and each line leads to the place where it is done.
- "Users" and "Conversion" are in the first version because dashboards have them. Nobody in the workshop decides anything with them.
- The time of the last update answers the question whether the number can be trusted.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports nothing for the page.
- [ ] For each number: who does what differently when it changes? Without an answer it goes.
- [ ] New data does not move what somebody is reading.
- [ ] Chosen filters are visible and in the address.
