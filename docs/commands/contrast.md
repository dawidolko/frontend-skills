# contrast

The WCAG 2 contrast ratio of two colours, what it is enough for, and the nearest colour of the same hue that passes.

<!-- run: contrast --help -->
```text
$ npx github:dawidolko/frontend-skills contrast --help
Usage: frontend-skills contrast <text colour> <background colour> [options]

  --min <ratio>   the ratio to reach (default 4.5; use 3 for large text, icons and borders)
  --json          print the result as JSON

Colours: hex, names, rgb(), hsl(), hwb(), oklab(), oklch(). Put quotes around them: "#777" "oklch(0.98 0 0)"
```

## Examples

<!-- run: contrast "#9ca3af" "#ffffff" -->
```text
$ npx github:dawidolko/frontend-skills contrast "#9ca3af" "#ffffff"
#9ca3af on #ffffff: 2.53:1
  fails    7:1  text, level AAA
  fails  4.5:1  text, level AA
  fails    3:1  large text (24px, or 18.66px and bold), icons and borders of controls
Nearest text colour that reaches 4.5:1: #6f7681
```

<!-- run: contrast "oklch(0.45 0.1 155)" white -->
```text
$ npx github:dawidolko/frontend-skills contrast "oklch(0.45 0.1 155)" white
oklch(0.45 0.1 155) on white: 7.08:1
  passes   7:1  text, level AAA
  passes 4.5:1  text, level AA
  passes   3:1  large text (24px, or 18.66px and bold), icons and borders of controls
```

Put quotes around hex colours: a shell reads `#` as the beginning of a comment.

The [`a11y/contrast-literal`](../../rules/a11y/contrast-literal/rule.md) rule uses the same calculation for every pair that one CSS rule sets together. Pairs that meet through the cascade need a rendered page: [`audit --url`](audit.md). Which pairs a design needs is in [`fe-color-system`](../skills/fe-color-system.md).

## Exit codes

`0` the pair reaches the ratio (`--min`, default 4.5), `1` it does not, `2` a colour could not be read.
