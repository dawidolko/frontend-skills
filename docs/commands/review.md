# review

Takes stock of the look: how many font sizes, distances, colours, radii, shadows, layers, durations and breakpoints the source uses, which colours are nearly the same, which habits make a page look like every other, and what a person should ask. It counts and never judges.

<!-- run: review --help -->
```text
$ npx github:dawidolko/frontend-skills review --help
Usage: frontend-skills review [path] [--json]

  path      a file or folder to review (default: the whole project)
  --json    every value with its count and first place, for agents
```

## Example

<!-- run: review | in: fixtures/showcase/before -->
```text
$ npx github:dawidolko/frontend-skills review
Design review of 1 file.

                    different by hand     by token
  Font sizes                2       2           0%
  Colours                   3       4           0%

Font sizes, each used once: 11px at newsletter.html:9, 14px at newsletter.html:8
Colours: #ffffff (2)
  used once: #8b5cf6 at newsletter.html:10, #9ca3af at newsletter.html:9

No signals of a stock look.

Findings of the design, ux and ui rules:
  a11y/contrast-literal 2x, first at newsletter.html:9
  design/tiny-text 1x, first at newsletter.html:9

Look at the page and answer (27 questions in all, see --json):
  design/own-direction       A design has its own reasons: subject, audience, one idea, not the defaults of a generator.
  design/one-primary         A view has one main action, and it is the only button that looks like one.
  design/type-scale          Text uses a small set of sizes with visible steps, usually five to seven.
  design/spacing-scale       Distances come from one scale, and related things stand closer than unrelated ones.
  ux/empty-state             An empty list says why it is empty and offers the next step.
  ux/loading-state           Waiting shows the shape of what comes, keeps the old content when it can, and is announced.
  ux/error-recovery          When something fails, the person reads what happened, what was kept and what to do now.
  ux/button-verb             A button names its action with a verb and an object: "Send invoice", not "OK" or "Submit".

The numbers do not judge. The skill fe-design-review says how to read them.
```

## How to read it

| You see | It often means | Next |
| --- | --- | --- |
| many font sizes, several used once | there is no type scale | [`fe-typography`](../skills/fe-typography.md) |
| distances off a 2px step | placed by eye | [`fe-ui-craft`](../skills/fe-ui-craft.md) |
| nearly equal colours | copied values instead of tokens | [`fe-design-tokens`](../skills/fe-design-tokens.md) |
| a low share "by token" | tokens exist and are not used | [`css/design-tokens`](../../rules/css/design-tokens/rule.md) |
| large layers | stacking by force | [`ui/portal-stacking`](../../rules/ui/portal-stacking/rule.md) |
| signals of a stock look | the defaults of a generator were kept | [`design/own-direction`](../../rules/design/own-direction/rule.md) |

Ask your agent for a design review: the skill [`fe-design-review`](../skills/fe-design-review.md) runs this command, looks at pictures of the page and writes a short ranked list.

## What it reads

Stylesheets, `<style>` blocks, `style` attributes, the styles inside scripts (styled-components, Emotion, Linaria, Goober, Lit, vanilla-extract and StyleX) and Tailwind classes. A named class such as `p-4` or `text-brand` is resolved through your `@theme` or `tailwind.config`, and counts as "by token"; an arbitrary value such as `text-[13px]` counts as "by hand". `rem` is shown in pixels at the default size of 16.

## Exit codes

`0` always when it could run, `2` a wrong path.
