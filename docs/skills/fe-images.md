<!-- Written by tools/docs.mjs from skills/performance/fe-images/SKILL.md. Change the skill, not this page. -->

# Images and media delivery (`fe-images`)

Delivers images that are light, sharp and stable - AVIF or WebP, srcset and sizes, picture for formats and art direction, width and height against layout shift, an eager high-priority LCP image, lazy loading below the fold, video instead of GIF, SVG for icons and logos, and the framework image components. Use when adding or reviewing images, a hero, a gallery, or when LCP or CLS is poor.

| | |
| --- | --- |
| Area | Performance |
| Installed when the project has | any front end |
| Loaded for files like | `**/*.html` `**/*.jsx` `**/*.tsx` `**/*.vue` `**/*.svelte` `**/*.astro` and more |
| Size (estimated tokens) | 81 always, 1054 when used, 488 and 1726 for the reference |
| Source | [SKILL.md](../../skills/performance/fe-images/SKILL.md), [example.md](../../skills/performance/fe-images/references/example.md), [images.md](../../skills/performance/fe-images/references/images.md) |

## What it tells the agent

- Every `<img>` has `width` and `height` (or a CSS `aspect-ratio`) so space is reserved (perf/img-dimensions).
- The likely LCP image is eager with `fetchpriority="high"`; never `loading="lazy"` on it (perf/lcp-image-priority).
- Images below the first screen get `loading="lazy"`; only one or two images get `fetchpriority="high"`.
- A `srcset` with `w` descriptors always has a matching `sizes` (perf/srcset-sizes).
- `<picture>` ends with an `<img>` carrying `src`, `alt`, `width` and `height` (html/picture-img).
- Photos are AVIF or WebP at the size they are shown, not large JPEG or PNG (perf/img-modern-format).
- No image file over the budget, 250 KB by default (perf/large-image); no GIF over 100 KiB, use a muted looping video (perf/gif-to-video).
- Every image has `alt`: the meaning, or `alt=""` when decorative (a11y/img-alt).
- Use the framework's image component when there is one; it writes `srcset`, sizes and formats for you.
- Logos are SVG; icons come from the project's generated icon set, never an `<img>` of an icon file (html/project-icons).
- The LCP image is in the HTML, not injected by JavaScript or hidden in a CSS background.

## Rules it teaches

| Rule | Severity | Checked by | In one sentence |
| --- | --- | --- | --- |
| [`perf/img-dimensions`](../../rules/perf/img-dimensions/rule.md) | moderate | audit | Every img has width and height attributes (or a CSS aspect ratio) so the browser reserves its space. |
| [`perf/lcp-image-priority`](../../rules/perf/lcp-image-priority/rule.md) | serious | audit | The image that is likely the LCP element loads eagerly with fetchpriority high; it is never lazy-loaded. |
| [`perf/srcset-sizes`](../../rules/perf/srcset-sizes/rule.md) | moderate | audit | A srcset with width descriptors (400w, 800w) comes with a sizes attribute that matches the image's displayed width. |
| [`html/picture-img`](../../rules/html/picture-img/rule.md) | serious | audit | Every picture element ends with an img that has src, alt, width and height; source elements alone render nothing. |
| [`perf/img-modern-format`](../../rules/perf/img-modern-format/rule.md) | moderate | audit --url | Photos and large raster images are served as AVIF or WebP at the size they are shown, not as large JPEG or PNG files. |
| [`perf/large-image`](../../rules/perf/large-image/rule.md) | moderate | audit | An image file in the source stays under the image budget (250 KB by default); larger ones are resized or re-encoded. |
| [`perf/gif-to-video`](../../rules/perf/gif-to-video/rule.md) | moderate | audit | Animations longer than a small icon are shipped as a muted, looping MP4 or WebM video, not as a GIF over 100 KiB. |
| [`html/project-icons`](../../rules/html/project-icons/rule.md) | minor | audit | Icons use the project's generated icon classes ({{icon-classes.example\|its icon classes}}), not separate SVG image files. |
| [`a11y/img-alt`](../../rules/a11y/img-alt/rule.md) | critical | audit | Every img and area element has an alt attribute; a decorative image has alt="". |

## Install only this one

```sh
npx github:dawidolko/frontend-skills init --only fe-images
```

[All skills](README.md) · [Page on the website](https://skills.dawidolko.pl/skills/fe-images/)
