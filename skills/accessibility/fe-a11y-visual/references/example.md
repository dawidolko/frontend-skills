# Worked example: a notice that does not rely on its colour

The task: "Show in the order list which payments failed, with a small icon button to try again."

## Bad

```css
.order { font-size: 11px; color: #9a9a9a; background: #ffffff; }
.order.failed { color: #e05252; }
.retry { width: 18px; height: 18px; }
```

The audit reports `a11y/contrast-literal`, `design/tiny-text`, `css/rem-units`. A person or the agent checks `a11y/no-color-only`, `a11y/target-size`.

## Good

```css
.order { font-size: 0.9375rem; color: #45403a; background: #ffffff; }
.order.failed { color: #9b1c1c; font-weight: 600; }
.retry { min-width: 2.75rem; min-height: 2.75rem; }
```

## Why

- `#9a9a9a` on white has 2.8:1, and text needs 4.5:1. The new grey has more than 9:1.
- Pixels ignore the text size that somebody chose in the browser. `rem` follows it.
- Red alone says nothing to a person who does not see red. The HTML adds the words "Payment failed"; the colour only repeats them.
- A target of 18 px is hard to hit. WCAG 2.2 asks for 24, a thumb is happier with 44.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills contrast "#45403a" "#ffffff"` passes, and so does every other pair of text and background.
- [ ] Take a grey screenshot: the failed orders are still easy to find.
- [ ] Zoom to 400 %: one column, no sideways scrolling, nothing covered.
- [ ] Turn on forced colours: borders and focus are still visible.
