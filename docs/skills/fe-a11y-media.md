<!-- Written by tools/docs.mjs from skills/accessibility/fe-a11y-media/SKILL.md. Change the skill, not this page. -->

# Media, motion and flashing (`fe-a11y-media`)

Makes audio, video and moving content usable to WCAG 2.2 AA as a target - captions with track, transcripts, audio description, no autoplaying sound, pause controls for anything that moves or loops, no flashing, reduced motion. Use when adding a video or audio player, a background video, an animated hero, a GIF or a ticker, or when asked "does this video need captions".

| | |
| --- | --- |
| Area | Accessibility |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.html` `**/*.jsx` `**/*.tsx` `**/*.vue` `**/*.svelte` `**/*.astro` and more |
| Size (estimated tokens) | 88 always, 825 when used, 373 and 1342 for the reference |
| Source | [SKILL.md](../../skills/accessibility/fe-a11y-media/SKILL.md), [example.md](../../skills/accessibility/fe-a11y-media/references/example.md), [media.md](../../skills/accessibility/fe-a11y-media/references/media.md) |

## What it tells the agent

- Recorded video with speech has captions: `<track kind="captions" src="….vtt" srclang default>` (a11y/video-captions).
- Recorded audio has a transcript next to it; video has audio description or a full text alternative (a11y/media-alternative).
- Nothing plays sound by itself; an autoplaying video is `muted` and `playsinline` (a11y/no-autoplay-audio).
- Anything that moves, loops or auto-updates for over 5 seconds has a visible pause control (a11y/pause-auto-motion).
- Nothing flashes more than three times a second (a11y/no-flash).
- Players show native `controls` or a custom control bar of real `<button>`s with names and states.
- Start non-essential motion only inside `@media (prefers-reduced-motion: no-preference)`.
- Never `<marquee>` or `<blink>`; never an animated GIF longer than 5 seconds without a way to stop it.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`a11y/video-captions`](../../rules/a11y/video-captions/rule.md) | critical | audit | Recorded video with speech or meaningful sound has synchronised captions, for example a &lt;track kind="captions">. |
| [`a11y/media-alternative`](../../rules/a11y/media-alternative/rule.md) | serious | a person | Recorded audio has a transcript; recorded video has audio description of what is only shown, or a full text alternative. |
| [`a11y/no-autoplay-audio`](../../rules/a11y/no-autoplay-audio/rule.md) | moderate | audit | No audio plays automatically; autoplaying video is muted, and any sound longer than 3 seconds can be paused or stopped. |
| [`a11y/pause-auto-motion`](../../rules/a11y/pause-auto-motion/rule.md) | serious | a person | Anything that moves, blinks, scrolls or updates by itself for more than 5 seconds has a visible pause or stop control. |
| [`a11y/no-flash`](../../rules/a11y/no-flash/rule.md) | critical | a person | Nothing flashes more than three times in any one second, unless the flash is small and below the general and red thresholds. |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-a11y-media
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-a11y-media/)
