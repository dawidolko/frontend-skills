# Dashboard reference

Depth for `fe-dashboards`; see also `fe-charts` and `fe-data-tables`.

## From question to block

| Question | Block |
| --- | --- |
| Is everything all right? | one line of status, and the list of problems |
| How much today, and is that normal? | figure with the same day last week |
| Where is it going? | line over the last weeks |
| What needs me? | list with actions, oldest first |
| What is best or worst? | sorted bars, top five |
| What just happened? | short feed with times |

Kinds: *watching* (now, large, few numbers, alarms), *working* (lists and actions), *analysing* (filters, comparisons, export). A page that tries to be all three is none.

## A key figure [design/kpi-context]

```html
<article class="kpi">
  <h3>Orders this week</h3>
  <p><strong>1,284</strong> <span class="better">8% more than last week</span></p>
  <a href="/orders?period=this-week">See the orders</a>
</article>
```

- Compare equal periods: Monday to Wednesday with Monday to Wednesday.
- Say in words whether the change is good; the colour repeats it.
- With few cases show the numbers, not percent.
- Four to six figures. If nobody reacts to a figure, remove it.
- Changing digits: `tabular-nums`, no counting animation from zero.

## Layout

```css
.dashboard {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: var(--space-6);
}
.main-answer { grid-column: span 8; }
.beside { grid-column: span 4; }
@media (width < 64rem) { .dashboard > * { grid-column: 1 / -1; } }
```

- The order in the HTML is the order of importance, because it is the order on a phone and in a screen reader.
- Panels are separated by space and a heading; a box around each is not needed.
- `minmax(0, 1fr)` keeps wide tables from pushing the grid apart. Panels are containers (`container-type: inline-size`), so a chart adapts to its panel.

## Filters and period

- One bar at the top: period, then what divides the business (shop, team). It stays the same on every tab.
- Show the period in words: "Last 7 days, 24 to 30 December".
- Say the time zone when people work in several.
- A filter that does not apply to a panel is named there: "All shops".

## Live data [ux/refresh-in-place]

| Freshness people need | How |
| --- | --- |
| Hours | on load, and when the tab becomes visible again |
| Minutes | poll, stop while `document.hidden` |
| Seconds | server-sent events; WebSocket only when the page also sends |

- Show "Updated 10:42". After missed updates say "Data from 10:42, connection lost".
- New rows wait behind a button; changed values may be marked once, without movement under reduced motion.
- An alarm uses `role="alert"` once, a sound only after a choice, and it can be confirmed.

## Speed

- Send the figures with the page. Charts below the fold load when they come near (`IntersectionObserver`), in a box of fixed height.
- Aggregate on the server. Load panels side by side, not one after another.
- A library for charts is loaded once, lazily (`fe-perf-delivery`).

## Permissions and first use

Someone without rights sees which part is missing and whom to ask. A new account sees an example with the label "Example data", or the steps to the first own data (`fe-onboarding`).

## Sources

- Carbon Design System, Dashboards: https://carbondesignsystem.com/data-visualization/dashboards/
- U.S. Web Design System, Data visualizations: https://designsystem.digital.gov/components/data-visualizations/
- WCAG 2.2, Understanding SC 2.2.2: https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html
- MDN, Server-sent events: https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events
- MDN, Page Visibility API: https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API
