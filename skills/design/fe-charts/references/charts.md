# Chart reference

Depth for `fe-charts`. Library versions checked on the npm registry 2026-12-30.

## From question to form [design/chart-type]

| Question | Form | Limits |
| --- | --- | --- |
| How did it change? | line | up to about 5 lines; more become small multiples |
| How did it change, few moments? | columns | up to about 12 |
| Which is largest? | horizontal bars, sorted | the top 5 to 10 plus "Other" |
| What part of the whole? | one stacked bar, or bars in percent | 2 to 4 parts |
| Are two things related? | scatter plot | thin points when there are many |
| How are values spread? | histogram, box plot | explain a box plot to a general audience |
| Is the goal reached? | number with a bar and a mark for the goal | |
| Where? | map only when the place explains it | otherwise bars by region |
| One value | the value, with a comparison | no gauge |

## Axes

- Bars and areas start at zero. Lines may start elsewhere; say so.
- Round steps (0, 50, 100), three to six of them; the unit stands once, in the title or at the top tick.
- Time runs in equal steps. A missing day is a gap in the line, not a zero.
- A logarithmic scale only for people who know it, with a label.
- Mark the present period as unfinished: a dashed end, "December, until the 30th".

## Colour for series [design/chart-direct-labels]

- What matters gets the accent, the rest grey. That alone solves most charts.
- Categories: up to six hues that differ in lightness as well, the same colour for the same thing on every chart.
- Quantity: one hue from light to dark. Below and above a middle: two hues with a neutral middle.
- Red and green only together with a sign or a word.
- Check each colour against the surface with `frontend-skills contrast`; 3:1 is the floor for lines and bars.

## An accessible figure [a11y/chart-alternative]

```html
<figure>
  <figcaption id="c1">Orders rose by a third in June</figcaption>
  <svg role="img" aria-labelledby="c1" aria-describedby="c1-text" viewBox="0 0 640 240">…</svg>
  <p id="c1-text">From 312 in May to 415 in June, the highest month of the year.</p>
  <details>
    <summary>Orders per month as a table</summary>
    <table>…</table>
  </details>
</figure>
```

- `role="img"` hides the inner parts from screen readers. For a chart one can explore, each point needs focus, a name and arrow keys instead; the table is the cheaper equal.
- A canvas has no content of its own: hide it with `aria-hidden="true"` and keep text and table.
- A tooltip follows focus and touch, not only the pointer, and closes with Escape.

## Bars without a library

```html
<table class="bars">
  <caption>Orders by country</caption>
  <tr><th scope="row">Poland</th><td><span class="bar" style="inline-size: 100%"></span>412</td></tr>
  <tr><th scope="row">Germany</th><td><span class="bar" style="inline-size: 57%"></span>235</td></tr>
</table>
```

Text, table and chart in one, readable without CSS. Many dashboards need nothing more.

## Libraries

| Library | Draws | Choose it when |
| --- | --- | --- |
| Observable Plot 0.6 | SVG | exploring and standard charts in few lines, any framework |
| D3 7 | what you write | the chart exists in no library |
| Recharts 3 | SVG | React, standard charts as components |
| LayerChart 2 | SVG, canvas | Svelte |
| Unovis 1 | SVG | the same charts in several frameworks |
| Chart.js 4 | canvas | simple charts, any framework |
| ECharts 6 | canvas, SVG | many chart types, large data, generated descriptions (`aria.enabled`) |
| uPlot 1 | canvas | time series with very many points |

Compare the size after tree shaking in your own build. SVG can be styled with your tokens and is easier to make accessible; with thousands of points canvas is smoother.

## Small screens

- Fewer ticks, not smaller letters; text in the chart stays at 12px or more.
- Turn columns into horizontal bars when the names are long.
- Keep a useful height; a chart squeezed flat hides every change.

## Sources

- U.S. Web Design System, Data visualizations: https://designsystem.digital.gov/components/data-visualizations/
- Carbon Design System, Chart types: https://carbondesignsystem.com/data-visualization/chart-types/
- W3C WAI, Complex images: https://www.w3.org/WAI/tutorials/images/complex/
- W3C, WAI-ARIA Graphics Module: https://www.w3.org/TR/graphics-aria-1.0/
- WCAG 2.2, Understanding SC 1.4.11: https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
- Observable Plot: https://observablehq.com/plot/
