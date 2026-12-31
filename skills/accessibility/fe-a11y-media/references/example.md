# Worked example: a film on the home page

The task: "Put our workshop film at the top of the page."

## Bad

```html
<video src="/workshop.mp4" autoplay loop></video>
```

The audit reports `a11y/video-captions`, `a11y/no-autoplay-audio`. A person or the agent checks `a11y/media-alternative`.

## Good

```html
<video src="/workshop.mp4" poster="/workshop.jpg" width="1280" height="720" controls preload="none">
  <track kind="captions" src="/workshop.en.vtt" srclang="en" label="English" default>
</video>
<p><a href="/workshop-transcript">Read what is said and shown in the film</a></p>
```

## Why

- Sound that starts by itself talks over a screen reader, and most browsers block it anyway.
- Without `controls` nobody can pause, turn down or go back.
- Captions carry the speech for people who cannot hear it or have the sound off. The transcript also carries what is only shown.
- `preload="none"` with a poster keeps the film from loading before somebody wants it.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `a11y/video-captions` and no `a11y/no-autoplay-audio`.
- [ ] Watch a minute with the sound off: you know who speaks and what they say.
- [ ] Nothing flashes more than three times in a second.
- [ ] A film without sound that only decorates is muted, has a pause button and stops for people who asked for less motion.
