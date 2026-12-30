# Design review reference

Depth for `fe-design-review`. The command never says "good" or "bad"; it counts. The judgement is yours.

## Questions

| Area | Ask |
| --- | --- |
| First look (5 seconds) | What is this, for whom, what do I do? |
| Order | Is the biggest thing the most important one? One main button? |
| Type | Few sizes, clearly different? Lines of 45 to 75 characters? |
| Space | Related things close, groups apart, equal things equal? |
| Alignment | How many left edges are there? |
| Colour | Does the accent mean something? Is contrast enough in both themes? |
| States | Empty, loading, error, one item, a thousand items, long names? |
| Words | Do buttons say what happens? Do errors help? |
| Movement | Does it explain something? Is it quiet with reduced motion? |
| Phone | Reach, size of targets, keyboard, no sideways scrolling? |
| Own look | Could another product use this page after changing the logo? |

## Reading the numbers

| `review` shows | Often means | Look at |
| --- | --- | --- |
| Many font sizes, some used once | no type scale | `fe-typography` |
| Distances beside the scale (13px, 27px) | placed by eye | `fe-ui-craft` |
| Many near equal colours | copied values instead of tokens | `fe-design-tokens` |
| Many radii and shadows | parts from several sources | the shared components |
| Large `z-index` values | stacking by force | `fe-component-libraries` |
| "Stock look" signals | the defaults of a generator were kept | `fe-ui-craft` |

A number alone is no fault: a marketing page with a poster may need its one odd size.

## Report

```text
Page: /orders at 390 and 1440 px, light and dark. Assumption: staff open it every morning.

Works: calm colours, clear table, good words on the buttons.

1. The export button is as loud as "New order". Make it quiet (secondary). OrderPage.tsx:32
2. No empty state: a new shop sees a bare table header. Say what will appear and link "New order".
3. Three distances between label and field (4, 6, 10 px). Use --space-1. Field.css:12, Filter.css:8
4. The date is grey on grey, 3.1:1. --text-quiet gives 5.4:1. Table.css:20

Numbers (review): 9 font sizes, 14 distances, 3 radii. After points 1 to 4: 7, 9, 2.
```

The figures in this example are invented to show the form; write only what you measured.

## Weak advice to avoid

- "Make it pop", "more modern", "cleaner": say what, where and why.
- Adding cards, gradients or icons to fill a quiet page. Space is allowed.
- Repairing taste while a form loses its data on an error.
- Redesigning a page the person only wanted polished.
- Praise or blame without having looked at a picture.

## Sources

- GOV.UK Design System, Layout: https://design-system.service.gov.uk/styles/layout/
- GOV.UK Design System, Type scale: https://design-system.service.gov.uk/styles/type-scale/
- W3C WAI, Designing for Web Accessibility: https://www.w3.org/WAI/tips/designing/
- WCAG 2.2, How to Meet: https://www.w3.org/WAI/WCAG22/quickref/
