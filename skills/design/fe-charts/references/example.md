# Worked example: sales of four months

The task: "Show in the report how the sales went."

## Bad

```html
<div id="chart" class="pie-3d"></div>
<div class="legend"><i class="c1"></i> Jan <i class="c2"></i> Feb <i class="c3"></i> Mar <i class="c4"></i> Apr</div>
```

The audit finds nothing here, because no script can judge it. A person or the agent checks `design/chart-type`, `design/chart-direct-labels`, `a11y/chart-alternative`.

## Good

```html
<figure>
  <figcaption>Sales fell in March, when the workshop was closed for two weeks</figcaption>
  <svg viewBox="0 0 320 160" role="img" aria-label="Sales by month in thousand zł: January 42, February 45, March 21, April 48">
    <rect x="10" y="46" width="60" height="84" fill="#b9b2a6"/>
    <rect x="90" y="40" width="60" height="90" fill="#b9b2a6"/>
    <rect x="170" y="88" width="60" height="42" fill="#7a2e12"/>
    <rect x="250" y="34" width="60" height="96" fill="#b9b2a6"/>
    <text x="40" y="150" text-anchor="middle">Jan 42</text>
    <text x="120" y="150" text-anchor="middle">Feb 45</text>
    <text x="200" y="150" text-anchor="middle">Mar 21</text>
    <text x="280" y="150" text-anchor="middle">Apr 48</text>
  </svg>
</figure>
```

## Why

- A pie shows parts of a whole. Months are a row in time, so bars or a line.
- In 3D the piece in front looks bigger than it is.
- With a legend the eye travels between the colour and the word. Here the value stands under its bar.
- The heading says what the chart shows, and one colour points at it.
- The bars start at zero: twice as high is twice as much.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills search chart` was asked which chart fits the question.
- [ ] The same numbers are on the page as text or as a table.
- [ ] Printed in grey the chart still says the same.
- [ ] Without the heading, somebody else reads the same message out of it.
