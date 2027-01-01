# Worked example: sales of half a year

The task: "Show in the report how the sales went."

## Bad

```html
<style>
  .chart { display: flex; align-items: center; gap: 24px; max-width: 34rem; padding: 24px; border-radius: 20px; background: #ffffff; box-shadow: 0 10px 30px rgb(0 0 0 / 10%); font-family: Inter, system-ui, sans-serif; }
  .donut { flex: none; width: 190px; height: 190px; border-radius: 50%; background: radial-gradient(#ffffff 50%, transparent 51%), conic-gradient(#6366f1 0 16%, #ec4899 0 33%, #f59e0b 0 41%, #10b981 0 59%, #06b6d4 0 78%, #a855f7 0); }
  .legend { display: grid; gap: 8px; color: #6b7280; font-size: 14px; }
  .legend i { display: inline-block; width: 12px; height: 12px; margin-right: 8px; border-radius: 50%; background: var(--c); }
</style>
<div class="chart">
  <div class="donut"></div>
  <div class="legend">
    <b>Sales Overview 📈</b>
    <span><i style="--c: #6366f1"></i>Jan</span>
    <span><i style="--c: #ec4899"></i>Feb</span>
    <span><i style="--c: #f59e0b"></i>Mar</span>
    <span><i style="--c: #10b981"></i>Apr</span>
    <span><i style="--c: #06b6d4"></i>May</span>
    <span><i style="--c: #a855f7"></i>Jun</span>
  </div>
</div>
```

The audit reports `css/rem-units`. A person or the agent checks `design/chart-type`, `design/chart-direct-labels`, `a11y/chart-alternative`.

## Good

```html
<style>
  .sales { max-width: 42rem; margin: 0; padding: 1.5rem; background: #ffffff; color: #15202b; font: 1rem/1.5 "Public Sans", system-ui, sans-serif; }
  .sales figcaption { margin-bottom: 1.25rem; }
  .sales b { display: block; max-width: 24ch; font-size: 1.5rem; line-height: 1.2; letter-spacing: -0.02em; text-wrap: balance; }
  .sales span, .sales p { color: #52606d; }
  .sales p { margin: 1rem 0 0; font-size: 0.9375rem; }
  .sales svg { display: block; width: 100%; height: auto; }
  .sales .bar { stroke: #c3ccd5; stroke-width: 68px; }
  .sales .low { stroke: #c2410c; stroke-width: 68px; }
  .sales text { fill: #52606d; font-size: 0.9375rem; text-anchor: middle; }
  .sales .value { fill: #15202b; font-weight: 700; }
  .sales .note { fill: #9a3412; font-weight: 600; text-anchor: middle; }
</style>
<figure class="sales">
  <figcaption><b>Two closed weeks cost us half of March</b><span>Sales in thousand zł, January to June 2026</span></figcaption>
  <svg viewBox="0 0 540 240" role="img" aria-label="Sales by month in thousand zł: January 42, February 45, March 21, April 48, May 52, June 55">
    <path class="bar" d="M42 210V67M134 210V57M318 210V47M410 210V33M502 210V23"/>
    <path class="low" d="M226 210V139"/>
    <text class="value" x="42" y="58">42</text><text x="42" y="232">Jan</text>
    <text class="value" x="134" y="48">45</text><text x="134" y="232">Feb</text>
    <text class="value" x="226" y="130">21</text><text x="226" y="232">Mar</text>
    <text class="value" x="318" y="38">48</text><text x="318" y="232">Apr</text>
    <text class="value" x="410" y="24">52</text><text x="410" y="232">May</text>
    <text class="value" x="502" y="14">55</text><text x="502" y="232">Jun</text>
    <text class="note" x="226" y="86">closed 3 to 16</text><path d="M226 94v22" stroke="#c2410c" stroke-width="2"/>
    <path d="M0 210.5H540" stroke="#15202b"/>
  </svg>
  <p>Without March the half-year grew in every month, from 42 to 55 thousand.</p>
</figure>
```

## Why

- A ring shows parts of a whole. Months are a row in time, so bars or a line.
- Nobody can read from the ring how much March was, or that something happened there. That was the whole point of the report.
- With a legend the eye travels between the colour and the word. Here the name and the value stand at their bar.
- The heading says what the chart shows, one colour points at it, and a short note says why.
- The bars start at zero: twice as high is twice as much.
- The picture has one label that reads out all the months and values, so a person who listens to the page gets the same facts as a person who looks at it.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills search chart` was asked which chart fits the question.
- [ ] The same numbers are on the page as text or as a table.
- [ ] Printed in grey the chart still says the same.
- [ ] Without the heading, somebody else reads the same message out of it.
