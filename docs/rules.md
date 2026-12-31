<!-- Written by tools/docs.mjs. -->

# All rules

395 rules in 30 areas: 269 checked in the source by `audit`, 20 on a running page by `audit --url`, 106 for a person or the agent. Each links to its file with the reason, the fix, examples and sources; `npx github:dawidolko/frontend-skills explain a11y/img-alt` prints the same.

[a11y](#a11y) · [angular](#angular) · [astro](#astro) · [css](#css) · [design](#design) · [email](#email) · [html](#html) · [i18n](#i18n) · [js](#js) · [native](#native) · [next](#next) · [nuxt](#nuxt) · [perf](#perf) · [qwik](#qwik) · [react](#react) · [responsive](#responsive) · [sass](#sass) · [security](#security) · [seo](#seo) · [solid](#solid) · [state](#state) · [svelte](#svelte) · [tailwind](#tailwind) · [test](#test) · [tooling](#tooling) · [ts](#ts) · [ui](#ui) · [ux](#ux) · [vue](#vue) · [webc](#webc)

## a11y

| Rule | Severity | Check | In one sentence |
| --- | --- | --- | --- |
| [`a11y/accordion-header`](../rules/a11y/accordion-header/rule.md) | moderate | manual | Each accordion header is a button with aria-expanded inside a heading of the right level; or use details and summary. |
| [`a11y/aria-hidden-focusable`](../rules/a11y/aria-hidden-focusable/rule.md) | serious | static | aria-hidden="true" is never on a focusable element or on an element that contains one. |
| [`a11y/aria-label-generic`](../rules/a11y/aria-label-generic/rule.md) | serious | static | aria-label and aria-labelledby go on controls, landmarks and named roles, never on a plain div, span or p. |
| [`a11y/aria-ref-exists`](../rules/a11y/aria-ref-exists/rule.md) | serious | static | Ids named in aria-labelledby, aria-describedby and aria-errormessage exist in the page and are unique. |
| [`a11y/aria-valid`](../rules/a11y/aria-valid/rule.md) | serious | static | Every role value is a real WAI-ARIA role and every aria-* attribute name exists (aria-labelledby, not aria-labeledby). |
| [`a11y/autocomplete-valid`](../rules/a11y/autocomplete-valid/rule.md) | serious | static | An autocomplete attribute holds only tokens the HTML standard defines (email, given-name, new-password…). |
| [`a11y/carousel-controls`](../rules/a11y/carousel-controls/rule.md) | serious | manual | A carousel has named previous and next buttons, a pause button first in its Tab order when it rotates, and stops on hover and focus. |
| [`a11y/chart-alternative`](../rules/a11y/chart-alternative/rule.md) | serious | manual | A chart has a short name, a text that states its finding, and its data as a table. |
| [`a11y/color-contrast`](../rules/a11y/color-contrast/rule.md) | serious | browser | Text has a contrast ratio of at least 4.5:1 with its background; large text (24px, or 18.5px bold) at least 3:1. |
| [`a11y/combobox-keyboard`](../rules/a11y/combobox-keyboard/rule.md) | serious | manual | A combobox keeps focus in the input, marks the highlighted option with aria-activedescendant and supports Down, Up, Enter and Escape. |
| [`a11y/combobox-on-input`](../rules/a11y/combobox-on-input/rule.md) | serious | static | role="combobox" sits on the input itself (ARIA 1.2), not on a wrapper element that contains the input. |
| [`a11y/contrast-literal`](../rules/a11y/contrast-literal/rule.md) | serious | static | Text and background colours that one rule sets together reach 4.5:1, or 3:1 for large text. |
| [`a11y/control-name`](../rules/a11y/control-name/rule.md) | critical | static | Every button and link has an accessible name; icon-only controls get visually hidden text or aria-label. |
| [`a11y/dialog-focus`](../rules/a11y/dialog-focus/rule.md) | serious | manual | A modal moves focus inside on open, keeps Tab inside, closes on Escape, and returns focus to the control that opened it. |
| [`a11y/dialog-name`](../rules/a11y/dialog-name/rule.md) | serious | static | Every dialog has an accessible name, usually aria-labelledby pointing at its visible heading. |
| [`a11y/dialog-native`](../rules/a11y/dialog-native/rule.md) | minor | static | Build dialogs on the native &lt;dialog> element opened with showModal() rather than a div with role="dialog". |
| [`a11y/drag-alternative`](../rules/a11y/drag-alternative/rule.md) | serious | manual | Everything that works by dragging also works with single taps or buttons. |
| [`a11y/focus-forced-colors`](../rules/a11y/focus-forced-colors/rule.md) | moderate | static | A focus style made only of box-shadow keeps a transparent outline, so it survives forced colours. |
| [`a11y/focus-not-obscured`](../rules/a11y/focus-not-obscured/rule.md) | serious | manual | Sticky headers, footers, cookie banners and chat widgets never fully cover the element that has keyboard focus. |
| [`a11y/focus-route-change`](../rules/a11y/focus-route-change/rule.md) | moderate | manual | After a client-side route change, focus moves to the new page's heading or main region and the new title is announced. |
| [`a11y/focus-visible`](../rules/a11y/focus-visible/rule.md) | serious | static | Never remove the focus outline without drawing a visible replacement for keyboard focus. |
| [`a11y/font-size-relative`](../rules/a11y/font-size-relative/rule.md) | minor | static | The root font size is not set in pixels, so text follows the reader's default size; use rem for type. |
| [`a11y/form-errors`](../rules/a11y/form-errors/rule.md) | serious | manual | An input error is shown in text next to the field, tied to it with aria-describedby, and says how to fix it. |
| [`a11y/heading-order`](../rules/a11y/heading-order/rule.md) | moderate | static | Heading levels go down one step at a time: an h2 is followed by an h3, not by an h4. |
| [`a11y/hover-content-dismissible`](../rules/a11y/hover-content-dismissible/rule.md) | moderate | manual | Tooltips and popups shown on hover or focus close with Escape, stay while the pointer moves onto them, and do not vanish on a timer. |
| [`a11y/html-lang`](../rules/a11y/html-lang/rule.md) | serious | static | The html element names the language of the page in a non-empty lang attribute. |
| [`a11y/iframe-title`](../rules/a11y/iframe-title/rule.md) | serious | static | Every visible iframe has a title that says what it contains (map, video, payment form). |
| [`a11y/img-alt`](../rules/a11y/img-alt/rule.md) | critical | static | Every img and area element has an alt attribute; a decorative image has alt="". |
| [`a11y/input-label`](../rules/a11y/input-label/rule.md) | critical | static | Every form field has a programmatic label (label element, aria-label or aria-labelledby); a placeholder is not a label. |
| [`a11y/justified-text`](../rules/a11y/justified-text/rule.md) | minor | static | Body text is aligned to the start, not justified. |
| [`a11y/landmarks`](../rules/a11y/landmarks/rule.md) | moderate | browser | Each page has one main landmark, all content sits inside landmarks, and repeated landmarks of a kind have distinct labels. |
| [`a11y/lang-valid`](../rules/a11y/lang-valid/rule.md) | serious | static | Every lang value is a valid BCP 47 language tag ("en", "en-GB", "pl"), never "en_US" or a language name. |
| [`a11y/link-is-link`](../rules/a11y/link-is-link/rule.md) | serious | static | An &lt;a> is a real link with an href; an action is a &lt;button>, never &lt;a> without href, href="#" or javascript:. |
| [`a11y/link-text`](../rules/a11y/link-text/rule.md) | moderate | static | Link text says where the link goes; "click here", "read more" and "here" do not. |
| [`a11y/list-children`](../rules/a11y/list-children/rule.md) | moderate | static | ul and ol hold only li elements; dl holds dt, dd, or div groups of them. |
| [`a11y/media-alternative`](../rules/a11y/media-alternative/rule.md) | serious | manual | Recorded audio has a transcript; recorded video has audio description of what is only shown, or a full text alternative. |
| [`a11y/menu-keyboard`](../rules/a11y/menu-keyboard/rule.md) | serious | manual | Menus implement their keys - arrows move between items, Enter activates, Escape closes and returns focus to the button. |
| [`a11y/menu-not-for-site-nav`](../rules/a11y/menu-not-for-site-nav/rule.md) | moderate | static | Site navigation is a nav with a list of links and disclosure buttons, not role="menu" or role="menubar". |
| [`a11y/nav-label`](../rules/a11y/nav-label/rule.md) | moderate | static | When a page has more than one nav element, each has its own name. |
| [`a11y/nested-interactive`](../rules/a11y/nested-interactive/rule.md) | serious | static | A button or link holds no other control: no link in a button, no button in a link, no input in either. |
| [`a11y/no-autoplay-audio`](../rules/a11y/no-autoplay-audio/rule.md) | moderate | static | No audio plays automatically; autoplaying video is muted, and any sound longer than 3 seconds can be paused or stopped. |
| [`a11y/no-click-on-static`](../rules/a11y/no-click-on-static/rule.md) | serious | static | A click handler belongs on a button or link; a static element with one also needs a role, tabindex and a key handler. |
| [`a11y/no-color-only`](../rules/a11y/no-color-only/rule.md) | serious | browser | Colour is never the only cue; errors, states, links in text and chart series also differ by text, icon, shape or underline. |
| [`a11y/no-flash`](../rules/a11y/no-flash/rule.md) | critical | manual | Nothing flashes more than three times in any one second, unless the flash is small and below the general and red thresholds. |
| [`a11y/no-keyboard-trap`](../rules/a11y/no-keyboard-trap/rule.md) | critical | manual | Keyboard focus can always leave a component with Tab, Shift+Tab or Escape; only an open modal keeps focus inside. |
| [`a11y/no-meta-refresh`](../rules/a11y/no-meta-refresh/rule.md) | serious | static | No meta refresh reloads or redirects the page after a delay; redirect on the server or let people choose. |
| [`a11y/non-text-contrast`](../rules/a11y/non-text-contrast/rule.md) | serious | manual | Borders of fields, checkboxes, toggles, focus rings and meaningful icons have at least 3:1 contrast with their neighbours. |
| [`a11y/option-no-interactive`](../rules/a11y/option-no-interactive/rule.md) | serious | static | Options in a listbox or combobox popup hold only text and images, never links, buttons or fields. |
| [`a11y/page-title`](../rules/a11y/page-title/rule.md) | serious | static | Every HTML document has a title element that says what the page is about. |
| [`a11y/paste-allowed`](../rules/a11y/paste-allowed/rule.md) | serious | static | Pasting into a field is never blocked, least of all into a password or code field. |
| [`a11y/pause-auto-motion`](../rules/a11y/pause-auto-motion/rule.md) | serious | manual | Anything that moves, blinks, scrolls or updates by itself for more than 5 seconds has a visible pause or stop control. |
| [`a11y/popup-button-expanded`](../rules/a11y/popup-button-expanded/rule.md) | serious | static | A control that opens a popup (aria-haspopup or role="combobox") has aria-expanded that follows the open state. |
| [`a11y/positive-tabindex`](../rules/a11y/positive-tabindex/rule.md) | serious | static | No element has a tabindex greater than 0; focus order follows the source order. |
| [`a11y/prefer-native-element`](../rules/a11y/prefer-native-element/rule.md) | minor | static | Use the native element instead of a role it already provides (button, a href, input, h1–h6, nav, main, ul, li). |
| [`a11y/progress-name`](../rules/a11y/progress-name/rule.md) | serious | static | Every progress bar and meter has a name that says what is measured. |
| [`a11y/reflow`](../rules/a11y/reflow/rule.md) | serious | manual | At 320 CSS pixels wide (400% zoom) content reflows into one column with no horizontal scrolling, except tables, maps and similar. |
| [`a11y/scroll-padding-sticky`](../rules/a11y/scroll-padding-sticky/rule.md) | moderate | static | A project with a sticky or fixed page header sets scroll-padding or scroll-margin, so the header never covers the focused element. |
| [`a11y/scrollable-region-focusable`](../rules/a11y/scrollable-region-focusable/rule.md) | serious | browser | A scrolling region with no focusable content inside can itself take focus (tabindex="0") and has a name. |
| [`a11y/skip-link`](../rules/a11y/skip-link/rule.md) | moderate | browser | Pages with repeated header or navigation start with a "Skip to main content" link whose target exists and takes focus. |
| [`a11y/state-exposed`](../rules/a11y/state-exposed/rule.md) | serious | manual | Custom toggles, disclosures and selections expose their state (aria-expanded, aria-pressed, aria-checked, aria-selected). |
| [`a11y/status-message-live`](../rules/a11y/status-message-live/rule.md) | serious | manual | Messages that appear without moving focus (saved, results, errors, progress) are announced through a live region. |
| [`a11y/table-caption`](../rules/a11y/table-caption/rule.md) | minor | manual | A data table has a name, from a caption element or aria-labelledby pointing at the heading above it. |
| [`a11y/table-headers`](../rules/a11y/table-headers/rule.md) | serious | static | Data tables mark their header cells with th (with scope when needed); layout tables carry role="presentation". |
| [`a11y/table-sort`](../rules/a11y/table-sort/rule.md) | moderate | manual | Sortable columns use a button inside the th, and aria-sort only on the header of the column that is sorted. |
| [`a11y/tabs-keyboard`](../rules/a11y/tabs-keyboard/rule.md) | serious | manual | A tab list is one Tab stop; Left and Right Arrow (Up and Down when vertical), Home and End move between tabs. |
| [`a11y/tabs-selected`](../rules/a11y/tabs-selected/rule.md) | serious | static | Every role="tab" carries aria-selected, true on the active tab and false on the others. |
| [`a11y/target-size`](../rules/a11y/target-size/rule.md) | serious | browser | Pointer targets are at least 24 by 24 CSS pixels, or spaced so a 24px circle on each does not touch another target. |
| [`a11y/text-spacing`](../rules/a11y/text-spacing/rule.md) | serious | browser | Text survives line height 1.5, paragraph spacing 2em, letter spacing 0.12em and word spacing 0.16em without being cut off. |
| [`a11y/toast-timing`](../rules/a11y/toast-timing/rule.md) | moderate | manual | Toasts with actions or information the user needs do not disappear on a timer; others stay long enough and pause on hover and focus. |
| [`a11y/video-captions`](../rules/a11y/video-captions/rule.md) | critical | static | Recorded video with speech or meaningful sound has synchronised captions, for example a &lt;track kind="captions">. |
| [`a11y/zoom-not-blocked`](../rules/a11y/zoom-not-blocked/rule.md) | critical | static | The viewport never disables zoom (no user-scalable=no, no maximum-scale below 2). |

## angular

| Rule | Severity | Check | In one sentence |
| --- | --- | --- | --- |
| [`angular/banana-in-box`](../rules/angular/banana-in-box/rule.md) | moderate | static | Two-way binding is written [(prop)], brackets outside; ([prop]) silently binds an event named [prop] instead. |
| [`angular/computed-not-effect`](../rules/angular/computed-not-effect/rule.md) | moderate | manual | Derive state with computed() (or linkedSignal()); never copy one signal into another inside effect(). |
| [`angular/control-flow`](../rules/angular/control-flow/rule.md) | minor | static | Templates use the built-in @if, @for and @switch blocks, not the *ngIf, *ngFor and *ngSwitch directives deprecated in v20. |
| [`angular/for-track-id`](../rules/angular/for-track-id/rule.md) | moderate | static | An @for block tracks a stable unique field of the item (track item.id), not the item object itself. |
| [`angular/ng-optimized-image`](../rules/angular/ng-optimized-image/rule.md) | moderate | static | Static images in Angular templates use NgOptimizedImage (ngSrc with width and height, or fill), not a plain src. |
| [`angular/no-bypass-security-trust`](../rules/angular/no-bypass-security-trust/rule.md) | serious | manual | DomSanitizer bypassSecurityTrust* calls never receive user or server data; each one is a reviewed exception. |
| [`angular/router-aria-current`](../rules/angular/router-aria-current/rule.md) | moderate | static | A routerLinkActive link also sets ariaCurrentWhenActive, so the current page is announced, not only styled. |
| [`angular/ssr-browser-globals`](../rules/angular/ssr-browser-globals/rule.md) | serious | manual | Code that runs on the server never touches window, document, navigator or localStorage directly; use DI or afterNextRender. |
| [`angular/table-tbody`](../rules/angular/table-tbody/rule.md) | moderate | static | Table rows in Angular templates sit inside an explicit tbody (or thead/tfoot); the browser inserts one and hydration fails. |

## astro

| Rule | Severity | Check | In one sentence |
| --- | --- | --- | --- |
| [`astro/client-only-framework`](../rules/astro/client-only-framework/rule.md) | moderate | static | Give client:only the framework of the component (client:only="react"), and a fallback slot for the space it fills. |
| [`astro/directive-on-framework-component`](../rules/astro/directive-on-framework-component/rule.md) | moderate | static | Put client:* directives only on UI framework components imported into the .astro file, never on Astro components. |
| [`astro/public-env-secret`](../rules/astro/public-env-secret/rule.md) | serious | static | Never give a secret the PUBLIC_ prefix; in Astro those variables are built into client code. Declare secrets in astro:env as server secrets. |
| [`astro/script-processed`](../rules/astro/script-processed/rule.md) | moderate | static | Astro script tags carry no attribute but src so they are bundled; is:inline only on purpose, data-* instead of define:vars. |
| [`astro/server-defer-fallback`](../rules/astro/server-defer-fallback/rule.md) | moderate | static | A server island (server:defer) has slot="fallback" content of the same size, and receives only small serializable props. |
| [`astro/static-by-default`](../rules/astro/static-by-default/rule.md) | moderate | manual | Render framework components without a client directive unless they need interactivity, and pick the latest directive that works. |

## css

| Rule | Severity | Check | In one sentence |
| --- | --- | --- | --- |
| [`css/animate-composited`](../rules/css/animate-composited/rule.md) | moderate | static | Animations and transitions change transform and opacity, not layout properties such as width, height, top, left or margin. |
| [`css/animation-timeline-order`](../rules/css/animation-timeline-order/rule.md) | moderate | static | animation-timeline and animation-range come after the animation shorthand, which resets them. |
| [`css/asset-url`](../rules/css/asset-url/rule.md) | minor | static | In a bundled project, url() to images and fonts is a relative path or alias the bundler resolves, not a hard-coded root or public/ path. |
| [`css/baseline-check`](../rules/css/baseline-check/rule.md) | minor | manual | Before using a newer CSS feature, check its Baseline status against the project's browser targets and plan the fallback. |
| [`css/closed-overlay-display`](../rules/css/closed-overlay-display/rule.md) | serious | static | display is never set on a dialog or a popover itself, only on its open state ([open], :popover-open), so a closed one stays hidden. |
| [`css/color-scheme-dark`](../rules/css/color-scheme-dark/rule.md) | moderate | static | A site with a dark theme sets color-scheme, so form controls and scrollbars turn dark too. |
| [`css/container-query-container`](../rules/css/container-query-container/rule.md) | serious | static | Every @container size query has an ancestor with container-type to measure, and the container name it asks for is declared. |
| [`css/container-type-size`](../rules/css/container-type-size/rule.md) | moderate | static | Query containers use container-type inline-size; size is only for elements that get their height from elsewhere. |
| [`css/design-tokens`](../rules/css/design-tokens/rule.md) | minor | static | Colours and spacing come from the project's tokens (custom properties or variables); a literal that has a token, or repeats, is a finding. |
| [`css/discrete-transition`](../rules/css/discrete-transition/rule.md) | moderate | static | A transition of display, overlay or content-visibility says allow-discrete, or the element vanishes before its exit animation. |
| [`css/gap-over-margins`](../rules/css/gap-over-margins/rule.md) | minor | manual | Space the children of a flex or grid container with gap, not with margins on the children and last-child exceptions. |
| [`css/grid-areas-shape`](../rules/css/grid-areas-shape/rule.md) | serious | static | grid-template-areas has the same number of cells in each row, and each name fills one rectangle. |
| [`css/has-argument`](../rules/css/has-argument/rule.md) | moderate | static | Never put another :has() or a pseudo-element inside :has(); the browser drops the whole rule. |
| [`css/icon-from-set`](../rules/css/icon-from-set/rule.md) | minor | static | With a generated icon set, CSS uses its icon classes or mixin, never a url() hard-coded to an icon file. |
| [`css/import-first`](../rules/css/import-first/rule.md) | serious | static | "@import stands at the top of a stylesheet, before every other rule." |
| [`css/keyframes-typo`](../rules/css/keyframes-typo/rule.md) | serious | static | An animation names keyframes that exist in the project. |
| [`css/light-dark-color-scheme`](../rules/css/light-dark-color-scheme/rule.md) | moderate | static | A project that uses light-dark() declares color-scheme (light dark) on :root or in a meta tag, or the dark values never apply. |
| [`css/limited-needs-supports`](../rules/css/limited-needs-supports/rule.md) | moderate | static | CSS that only just became Baseline (anchor positioning, scroll-driven animations) sits in @supports with a working fallback. |
| [`css/logical-properties`](../rules/css/logical-properties/rule.md) | minor | manual | Sites that run or may run right to left use logical properties (margin-inline-start, inset-inline-end), not left and right. |
| [`css/nesting-no-concat`](../rules/css/nesting-no-concat/rule.md) | serious | static | In native CSS nesting, never build class names from "&" plus a suffix (&__title); write the full selector. |
| [`css/no-fixed-height-text`](../rules/css/no-fixed-height-text/rule.md) | serious | static | Boxes that hold text do not combine a fixed height with hidden overflow; use min-height so enlarged or spaced text is not clipped. |
| [`css/no-float-layout`](../rules/css/no-float-layout/rule.md) | minor | static | Page and component layout uses grid or flexbox; float is only for wrapping text around media, and clearfix hacks are gone. |
| [`css/no-id-selectors`](../rules/css/no-id-selectors/rule.md) | minor | static | Style elements by class, not by id; an id selector outweighs any number of classes and makes the rule hard to override. |
| [`css/no-important`](../rules/css/no-important/rule.md) | minor | static | !important appears only in utility classes, user-preference overrides and third-party overrides, never to win a specificity fight. |
| [`css/no-magic-numbers`](../rules/css/no-magic-numbers/rule.md) | minor | static | Offsets and spacing use the project's spacing scale or come from layout; hand-tuned one-off values such as top -7px are a finding. |
| [`css/no-stale-prefixes`](../rules/css/no-stale-prefixes/rule.md) | minor | static | No hand-written vendor prefixes for features browsers support unprefixed (border-radius, transitions, transforms, flexbox, gradients). |
| [`css/pause-auto-motion`](../rules/css/pause-auto-motion/rule.md) | serious | manual | Anything that moves, blinks or scrolls on its own for more than five seconds (carousels, marquees, background video) can be paused. |
| [`css/property-descriptors`](../rules/css/property-descriptors/rule.md) | moderate | static | An @property rule has syntax, inherits and (unless the syntax is "*") initial-value; without them it is ignored as a whole. |
| [`css/reduced-motion`](../rules/css/reduced-motion/rule.md) | moderate | static | Non-essential motion (entrance animations, parallax, smooth scrolling) respects prefers-reduced-motion. |
| [`css/rem-helper`](../rules/css/rem-helper/rule.md) | minor | static | Font sizes and spacing use the project's px-to-rem helper ({{rem-function.name\|its rem function}}), not raw px. |
| [`css/rem-units`](../rules/css/rem-units/rule.md) | minor | static | Font sizes are written in rem (or em), never px, in projects without a rem helper; with one, css/rem-helper applies. |
| [`css/starting-style-order`](../rules/css/starting-style-order/rule.md) | moderate | static | Put @starting-style after the rule it belongs to, or last inside it; placed before, it is overridden and nothing animates. |
| [`css/token-tiers`](../rules/css/token-tiers/rule.md) | moderate | manual | Components use tokens named after a role; raw palette values stay behind them. |
| [`css/token-typo`](../rules/css/token-typo/rule.md) | serious | static | A var() without a fallback names a custom property that the project defines. |
| [`css/unitless-line-height`](../rules/css/unitless-line-height/rule.md) | minor | static | line-height is a unitless number (for example 1.5), never px, em or a percentage, so it scales with each element's font size. |
| [`css/view-transition-name-unique`](../rules/css/view-transition-name-unique/rule.md) | moderate | static | Items of a rendered list never share one fixed view-transition-name; two visible elements with the same name cancel the transition. |
| [`css/z-index-scale`](../rules/css/z-index-scale/rule.md) | minor | static | z-index values come from a named scale (custom properties or Sass variables), not ad hoc numbers such as 999 or 9999. |

## design

| Rule | Severity | Check | In one sentence |
| --- | --- | --- | --- |
| [`design/chart-direct-labels`](../rules/design/chart-direct-labels/rule.md) | moderate | manual | Series are labelled on the chart and differ in more than colour. |
| [`design/chart-type`](../rules/design/chart-type/rule.md) | moderate | manual | The form of a chart follows the question; bars start at zero. |
| [`design/colour-roles`](../rules/design/colour-roles/rule.md) | moderate | manual | Each colour has a job; the accent marks what can be pressed, status colours mark status. |
| [`design/emoji-icon`](../rules/design/emoji-icon/rule.md) | minor | static | Icons come from the project's icon set; an emoji is not an icon. |
| [`design/kpi-context`](../rules/design/kpi-context/rule.md) | moderate | manual | A key figure shows what it is compared with, over which period, and whether that is good. |
| [`design/line-height`](../rules/design/line-height/rule.md) | minor | static | Body text has a line height of about 1.5; tight values are for headings. |
| [`design/measure`](../rules/design/measure/rule.md) | moderate | manual | Lines of running text are 45 to 80 characters long. |
| [`design/numeric-align`](../rules/design/numeric-align/rule.md) | moderate | manual | Numbers in a column are aligned to the end, with tabular figures and one precision. |
| [`design/one-primary`](../rules/design/one-primary/rule.md) | moderate | manual | A view has one main action, and it is the only button that looks like one. |
| [`design/own-direction`](../rules/design/own-direction/rule.md) | moderate | manual | A design has its own reasons: subject, audience, one idea, not the defaults of a generator. |
| [`design/placeholder-copy`](../rules/design/placeholder-copy/rule.md) | moderate | static | No page ships with lorem ipsum; real words decide the layout. |
| [`design/spacing-scale`](../rules/design/spacing-scale/rule.md) | moderate | manual | Distances come from one scale, and related things stand closer than unrelated ones. |
| [`design/tiny-text`](../rules/design/tiny-text/rule.md) | moderate | static | No interface text is smaller than 12px; body text starts at 16px. |
| [`design/type-scale`](../rules/design/type-scale/rule.md) | moderate | manual | Text uses a small set of sizes with visible steps, usually five to seven. |

## email

| Rule | Severity | Check | In one sentence |
| --- | --- | --- | --- |
| [`email/absolute-urls`](../rules/email/absolute-urls/rule.md) | critical | static | Images and links in an email have a full https address. |
| [`email/layout-table-role`](../rules/email/layout-table-role/rule.md) | moderate | static | A table that only makes the layout of an email has role='presentation'. |
| [`email/no-flex-grid`](../rules/email/no-flex-grid/rule.md) | serious | static | The layout of an email uses tables and inline-block, not flexbox, grid or positioning. |
| [`email/style-in-head`](../rules/email/style-in-head/rule.md) | serious | static | The style blocks of an email stand in the head and stay under 16,384 characters together. |
| [`email/works-without-pictures`](../rules/email/works-without-pictures/rule.md) | moderate | manual | An email says what it is about with pictures off, in plain text and in the preview line. |

## html

| Rule | Severity | Check | In one sentence |
| --- | --- | --- | --- |
| [`html/button-type`](../rules/html/button-type/rule.md) | minor | static | Every button states its type (button, submit or reset); the default is submit. |
| [`html/constraint-attr-type`](../rules/html/constraint-attr-type/rule.md) | moderate | static | Validation attributes match the input type (pattern and maxlength on text-like types, min, max and step on number and date types). |
| [`html/details-summary`](../rules/html/details-summary/rule.md) | moderate | static | The first child of a details element is its summary. |
| [`html/doctype`](../rules/html/doctype/rule.md) | moderate | static | Every HTML document starts with &lt;!doctype html> so the browser renders it in standards mode. |
| [`html/duplicate-id`](../rules/html/duplicate-id/rule.md) | serious | static | An id is used once in a document. |
| [`html/form-submit`](../rules/html/form-submit/rule.md) | moderate | manual | Fields sit in a form that is handled on its submit event with a submit button, so Enter, autofill and native validation work. |
| [`html/icon-from-set`](../rules/html/icon-from-set/rule.md) | minor | static | When the project has an icon set (sprite, icon classes or an Icon component), markup uses it, never a hard-coded path to an icon file. |
| [`html/input-type`](../rules/html/input-type/rule.md) | minor | static | An input for an email address, phone number or URL uses type email, tel or url, not text. |
| [`html/invoker-target`](../rules/html/invoker-target/rule.md) | serious | static | popovertarget and commandfor sit on a button, name an element that exists, and ask for something that element can do. |
| [`html/nested-form`](../rules/html/nested-form/rule.md) | serious | static | A form is never placed inside another form. |
| [`html/no-number-for-codes`](../rules/html/no-number-for-codes/rule.md) | moderate | static | Codes made of digits (postal codes, card numbers, one-time codes, PINs) use type text with inputmode numeric, not type number. |
| [`html/password-autocomplete`](../rules/html/password-autocomplete/rule.md) | moderate | static | Password fields say current-password (sign-in) or new-password (sign-up, change) in autocomplete, and never use autocomplete off. |
| [`html/picture-img`](../rules/html/picture-img/rule.md) | serious | static | Every picture element ends with an img that has src, alt, width and height; source elements alone render nothing. |
| [`html/project-icons`](../rules/html/project-icons/rule.md) | minor | static | Icons use the project's generated icon classes ({{icon-classes.example\|its icon classes}}), not separate SVG image files. |
| [`html/required-select-placeholder`](../rules/html/required-select-placeholder/rule.md) | moderate | static | A required single-choice select starts with an empty placeholder option (value=""), so the required check can fail. |
| [`html/valid-nesting`](../rules/html/valid-nesting/rule.md) | serious | static | A paragraph holds only phrasing content: no div, list, heading, table or another p inside a p. |

## i18n

| Rule | Severity | Check | In one sentence |
| --- | --- | --- | --- |
| [`i18n/dir-rtl`](../rules/i18n/dir-rtl/rule.md) | serious | static | Pages in right-to-left languages (Arabic, Hebrew, Persian, Urdu) set dir="rtl" on html together with lang. |
| [`i18n/explicit-locale`](../rules/i18n/explicit-locale/rule.md) | minor | static | Intl formatters and toLocale*String() receive the app's active locale instead of relying on the runtime default. |
| [`i18n/intl-format`](../rules/i18n/intl-format/rule.md) | moderate | static | Dates, times, numbers and prices are formatted with Intl for the user's locale, never assembled from parts. |
| [`i18n/logical-properties`](../rules/i18n/logical-properties/rule.md) | moderate | manual | In projects with a right-to-left locale, layout uses logical properties (margin-inline-start, inset-inline-end, text-align start). |
| [`i18n/no-string-concat`](../rules/i18n/no-string-concat/rule.md) | moderate | static | User-facing sentences are one message with placeholders, never joined from translated fragments and values. |
| [`i18n/plural-rules`](../rules/i18n/plural-rules/rule.md) | moderate | static | Plurals use the locale's plural rules (ICU plural or Intl.PluralRules), never count === 1 ? singular : plural. |
| [`i18n/same-keys`](../rules/i18n/same-keys/rule.md) | serious | manual | Every locale file has the same keys and placeholders as the source locale, and the plural forms its language needs. |

## js

| Rule | Severity | Check | In one sentence |
| --- | --- | --- | --- |
| [`js/asset-import`](../rules/js/asset-import/rule.md) | moderate | static | In a bundled project, images, fonts and media in component markup are imported or use the base-path helper, not hard-coded root paths. |
| [`js/document-write`](../rules/js/document-write/rule.md) | moderate | static | Never insert content with document.write; create elements or load scripts with the DOM. |
| [`js/feature-detect`](../rules/js/feature-detect/rule.md) | minor | static | Test for the feature you need (in, CSS.supports, matchMedia), not the browser name in navigator.userAgent. |
| [`js/fetch-check-ok`](../rules/js/fetch-check-ok/rule.md) | moderate | static | After fetch, check response.ok (or the status) before reading the body; fetch does not reject on 404 or 500. |
| [`js/listener-cleanup`](../rules/js/listener-cleanup/rule.md) | moderate | manual | Listeners, timers and observers a view starts are removed when it goes away; one AbortController signal can end them all. |
| [`js/motion-reduced`](../rules/js/motion-reduced/rule.md) | moderate | static | Movement started from a script checks prefers-reduced-motion first. |
| [`js/no-empty-catch`](../rules/js/no-empty-catch/rule.md) | moderate | static | A catch block never swallows an error silently; handle it, report it, or say in a comment why it is safe to ignore. |
| [`js/no-eval`](../rules/js/no-eval/rule.md) | serious | static | Never run strings as code - no eval, new Function, or a string as the first argument of setTimeout or setInterval. |
| [`js/no-floating-promises`](../rules/js/no-floating-promises/rule.md) | moderate | manual | Every promise is awaited, returned or given a .catch(); an async call is never left floating. |
| [`js/no-inline-handlers`](../rules/js/no-inline-handlers/rule.md) | moderate | static | Attach event handlers from script with addEventListener, not with onclick="..." attributes in HTML. |
| [`js/no-native-dialogs`](../rules/js/no-native-dialogs/rule.md) | moderate | static | The page asks and informs with its own dialog or status message, not with alert, confirm or prompt. |
| [`js/no-var`](../rules/js/no-var/rule.md) | minor | static | Declare variables with const, or let when they are reassigned; never with var. |
| [`js/passive-listeners`](../rules/js/passive-listeners/rule.md) | moderate | static | Mark touchstart, touchmove and wheel listeners { passive true } unless the handler really calls preventDefault(). |
| [`js/strict-equality`](../rules/js/strict-equality/rule.md) | minor | static | Compare with === and !==; loose == and != convert types first (x == null as a deliberate null-or-undefined test is the exception). |
| [`js/throw-error-objects`](../rules/js/throw-error-objects/rule.md) | minor | static | Throw and reject with Error objects (or subclasses), never with strings or plain objects. |
| [`js/view-transition-guard`](../rules/js/view-transition-guard/rule.md) | moderate | static | A view transition is an extra; the update runs in browsers without document.startViewTransition too. |

## native

| Rule | Severity | Check | In one sentence |
| --- | --- | --- | --- |
| [`native/font-scaling`](../rules/native/font-scaling/rule.md) | serious | static | Text grows with the text size of the system: allowFontScaling stays on and no fixed height cuts it. |
| [`native/platform-habits`](../rules/native/platform-habits/rule.md) | moderate | manual | The app follows the habits of each platform: back gesture, haptics, share sheet, date picker, permissions. |
| [`native/pressable-name`](../rules/native/pressable-name/rule.md) | serious | static | A pressable that shows only an icon or an image has an accessibility label. |
| [`native/pressable-role`](../rules/native/pressable-role/rule.md) | moderate | static | A pressable says what it is: role='button', 'link', 'checkbox' or another role. |
| [`native/safe-area`](../rules/native/safe-area/rule.md) | serious | static | The safe area comes from react-native-safe-area-context, not from the deprecated SafeAreaView. |
| [`native/text-in-view`](../rules/native/text-in-view/rule.md) | critical | static | Text stands inside a Text component, never directly inside a View. |
| [`native/virtualized-list`](../rules/native/virtualized-list/rule.md) | moderate | static | A long list is a FlatList or SectionList, not .map() inside a ScrollView. |

## next

| Rule | Severity | Check | In one sentence |
| --- | --- | --- | --- |
| [`next/async-params`](../rules/next/async-params/rule.md) | serious | static | Await params and searchParams in App Router pages, layouts and generateMetadata; Next.js 16 removed synchronous access. |
| [`next/image-fill-sizes`](../rules/next/image-fill-sizes/rule.md) | moderate | static | A next/image with fill (or sized by CSS) sets sizes, so the browser does not download a viewport-wide file for a small slot. |
| [`next/no-async-client-component`](../rules/next/no-async-client-component/rule.md) | serious | static | A Client Component is never an async function; fetch in a Server Component parent or read a promise with use(). |
| [`next/public-env-secret`](../rules/next/public-env-secret/rule.md) | serious | static | Never give a secret the NEXT_PUBLIC_ prefix; those values are copied into the JavaScript every visitor downloads. |
| [`next/redirect-outside-try`](../rules/next/redirect-outside-try/rule.md) | serious | static | Call redirect(), notFound() and their kin outside try blocks; they work by throwing, and a catch swallows them. |
| [`next/server-action-checks`](../rules/next/server-action-checks/rule.md) | serious | manual | Every Server Action checks who is calling and what they may change, validates its input and returns only what the UI needs. |
| [`next/use-client-at-leaves`](../rules/next/use-client-at-leaves/rule.md) | moderate | static | Keep App Router pages and layouts Server Components; put 'use client' on the small interactive component they render. |
| [`next/use-next-font`](../rules/next/use-next-font/rule.md) | moderate | static | Load web fonts with next/font (google or local), not a link or @import to the Google Fonts stylesheet. |
| [`next/use-next-image`](../rules/next/use-next-image/rule.md) | moderate | static | In a Next.js app, render images with next/image instead of a plain img element (a picture element with its own sources is fine). |

## nuxt

| Rule | Severity | Check | In one sentence |
| --- | --- | --- | --- |
| [`nuxt/async-data-key`](../rules/nuxt/async-data-key/rule.md) | moderate | static | A composable that wraps useAsyncData passes an explicit, unique key built from its inputs. |
| [`nuxt/fetch-composable-in-handler`](../rules/nuxt/fetch-composable-in-handler/rule.md) | moderate | static | Call useFetch and useAsyncData only in setup, plugins or composables; in event handlers use $fetch. |
| [`nuxt/no-bare-fetch-in-setup`](../rules/nuxt/no-bare-fetch-in-setup/rule.md) | moderate | static | Load a page's initial data with useFetch or useAsyncData, not a bare $fetch at the top of script setup. |
| [`nuxt/no-browser-api-in-setup`](../rules/nuxt/no-browser-api-in-setup/rule.md) | serious | static | Never touch window, document, localStorage or navigator at the top of script setup; it also runs on the server. |
| [`nuxt/no-module-scope-state`](../rules/nuxt/no-module-scope-state/rule.md) | serious | static | Never create ref() or reactive() state at module scope in a Nuxt app; use useState or a Pinia store. |
| [`nuxt/public-runtime-config`](../rules/nuxt/public-runtime-config/rule.md) | serious | static | Secrets live in the top level of runtimeConfig, never under runtimeConfig.public, which every page sends to the browser. |
| [`nuxt/route-announcer`](../rules/nuxt/route-announcer/rule.md) | moderate | static | The app renders NuxtRouteAnnouncer (in app.vue or a layout) so client-side page changes are announced. |
| [`nuxt/runtime-config-not-process-env`](../rules/nuxt/runtime-config-not-process-env/rule.md) | moderate | static | App code reads configuration with useRuntimeConfig() and tests the side with import.meta.client, not process.env or process.client. |

## perf

| Rule | Severity | Check | In one sentence |
| --- | --- | --- | --- |
| [`perf/bfcache-no-unload`](../rules/perf/bfcache-no-unload/rule.md) | moderate | static | No code listens to the unload event; use pagehide or visibilitychange so the page can use the back/forward cache. |
| [`perf/budget-in-ci`](../rules/perf/budget-in-ci/rule.md) | moderate | manual | The build fails when JavaScript, CSS or images grow past a written budget. |
| [`perf/cache-static-assets`](../rules/perf/cache-static-assets/rule.md) | moderate | browser | Content-hashed assets are cached for a year as immutable; HTML is revalidated (no-cache), never cached long. |
| [`perf/code-split`](../rules/perf/code-split/rule.md) | moderate | browser | JavaScript is split by route, and features that most visits do not use load on demand with dynamic import(). |
| [`perf/css-no-import`](../rules/perf/css-no-import/rule.md) | moderate | static | Shipped CSS does not chain stylesheets with @import; link them in the HTML or combine them in a build. |
| [`perf/field-data-p75`](../rules/perf/field-data-p75/rule.md) | minor | manual | Claims about Core Web Vitals come from field data at the 75th percentile, not from a Lighthouse score. |
| [`perf/font-display`](../rules/perf/font-display/rule.md) | minor | static | Every @font-face and Google Fonts URL sets font-display (swap or optional) so text is visible while the font loads. |
| [`perf/font-fallback-metrics`](../rules/perf/font-fallback-metrics/rule.md) | minor | manual | The fallback font is adjusted to the web font's metrics (size-adjust and overrides) so the swap does not shift the layout. |
| [`perf/font-preconnect`](../rules/perf/font-preconnect/rule.md) | minor | static | Fonts are self-hosted, or the font CDN's file origin (fonts.gstatic.com) is preconnected with crossorigin. |
| [`perf/font-preload-crossorigin`](../rules/perf/font-preload-crossorigin/rule.md) | moderate | static | A font preload has crossorigin (and type font/woff2); without it the preload is wasted and the font is fetched twice. |
| [`perf/font-woff2`](../rules/perf/font-woff2/rule.md) | moderate | static | Web fonts are served as WOFF2; TTF, OTF, EOT and plain WOFF files are dead weight for current browsers. |
| [`perf/gif-to-video`](../rules/perf/gif-to-video/rule.md) | moderate | static | Animations longer than a small icon are shipped as a muted, looping MP4 or WebM video, not as a GIF over 100 KiB. |
| [`perf/iframe-lazy`](../rules/perf/iframe-lazy/rule.md) | minor | static | Embedded videos and maps load lazily. |
| [`perf/img-dimensions`](../rules/perf/img-dimensions/rule.md) | moderate | static | Every img has width and height attributes (or a CSS aspect ratio) so the browser reserves its space. |
| [`perf/img-modern-format`](../rules/perf/img-modern-format/rule.md) | moderate | browser | Photos and large raster images are served as AVIF or WebP at the size they are shown, not as large JPEG or PNG files. |
| [`perf/inp-not-fid`](../rules/perf/inp-not-fid/rule.md) | moderate | static | Responsiveness is measured with INP (onINP); First Input Delay is retired and web-vitals 5 no longer exports onFID. |
| [`perf/large-image`](../rules/perf/large-image/rule.md) | moderate | static | An image file in the source stays under the image budget (250 KB by default); larger ones are resized or re-encoded. |
| [`perf/layout-shift`](../rules/perf/layout-shift/rule.md) | moderate | browser | Nothing moves after it appears - space is reserved for images, embeds, ads and late content (CLS 0.1 or less). |
| [`perf/lcp-image`](../rules/perf/lcp-image/rule.md) | moderate | browser | The LCP image is in the initial HTML, not lazy, and has fetchpriority="high"; a CSS background LCP image is preloaded. |
| [`perf/lcp-image-not-lazy`](../rules/perf/lcp-image-not-lazy/rule.md) | moderate | static | The image most likely to be the Largest Contentful Paint (hero, high priority) is never loading="lazy". |
| [`perf/lcp-image-priority`](../rules/perf/lcp-image-priority/rule.md) | serious | static | The image that is likely the LCP element loads eagerly with fetchpriority high; it is never lazy-loaded. |
| [`perf/lighthouse-ci`](../rules/perf/lighthouse-ci/rule.md) | minor | manual | Lighthouse in CI runs each URL several times, asserts on metrics and categories with realistic thresholds, and never demands a perfect 100. |
| [`perf/no-legacy-javascript`](../rules/perf/no-legacy-javascript/rule.md) | minor | browser | Do not ship polyfills and down-level transforms for features your target browsers already support; declare targets once. |
| [`perf/no-whole-library-import`](../rules/perf/no-whole-library-import/rule.md) | moderate | static | Client code does not import all of lodash or moment; use lodash-es, per-method imports, Intl or the platform. |
| [`perf/preload-as`](../rules/perf/preload-as/rule.md) | moderate | static | A preload link names what it loads with a valid as value. |
| [`perf/render-blocking-script`](../rules/perf/render-blocking-script/rule.md) | moderate | static | A script in the head loads with defer, async or type="module", never as a plain blocking script. |
| [`perf/speculation-rules-unsafe-url`](../rules/perf/speculation-rules-unsafe-url/rule.md) | serious | static | Speculation rules leave out links that change something when they are fetched, such as sign out or add to cart. |
| [`perf/speculation-rules-valid`](../rules/perf/speculation-rules-valid/rule.md) | moderate | static | A speculationrules script holds valid JSON, each rule names its URLs or a where condition, and eagerness is a real value. |
| [`perf/srcset-sizes`](../rules/perf/srcset-sizes/rule.md) | moderate | static | A srcset with width descriptors (400w, 800w) comes with a sizes attribute that matches the image's displayed width. |
| [`perf/third-party-async`](../rules/perf/third-party-async/rule.md) | moderate | static | Third-party scripts load with async or defer (or a framework strategy such as lazyOnload), never as parser-blocking tags. |
| [`perf/third-party-cost`](../rules/perf/third-party-cost/rule.md) | moderate | browser | Each third-party script earns its place, loads late, and heavy embeds (video, maps, chat) start as a lightweight facade. |
| [`perf/virtualize-long-lists`](../rules/perf/virtualize-long-lists/rule.md) | moderate | manual | A list of many hundred rows is paged, or renders only the rows in view. |
| [`perf/yield-long-tasks`](../rules/perf/yield-long-tasks/rule.md) | moderate | manual | Main-thread work over 50 ms is split and yields, and event handlers do the visible update first (INP 200 ms or less). |

## qwik

| Rule | Severity | Check | In one sentence |
| --- | --- | --- | --- |
| [`qwik/dollar-handlers`](../rules/qwik/dollar-handlers/rule.md) | serious | static | Event handlers of Qwik elements end in a dollar sign, as in onClick$. |
| [`qwik/serializable-state`](../rules/qwik/serializable-state/rule.md) | serious | manual | State and values that a dollar function closes over can be serialised. |
| [`qwik/visible-task`](../rules/qwik/visible-task/rule.md) | minor | static | useVisibleTask$ is the last resort, with a comment that says why. |

## react

| Rule | Severity | Check | In one sentence |
| --- | --- | --- | --- |
| [`react/no-array-index-key`](../rules/react/no-array-index-key/rule.md) | moderate | static | A list item's key comes from the data (an id), not from the array index. |
| [`react/no-derived-state-effect`](../rules/react/no-derived-state-effect/rule.md) | moderate | manual | Values computed from props or state are calculated during render, not copied into state by an effect. |
| [`react/no-nested-component`](../rules/react/no-nested-component/rule.md) | serious | manual | Components are declared at module level, never inside another component's body. |

## responsive

| Rule | Severity | Check | In one sentence |
| --- | --- | --- | --- |
| [`responsive/dynamic-viewport-units`](../rules/responsive/dynamic-viewport-units/rule.md) | minor | static | A full-height layout uses 100dvh (or svh) instead of 100vh, which is taller than the visible area on mobile. |
| [`responsive/input-zoom`](../rules/responsive/input-zoom/rule.md) | moderate | static | Text fields use a font size of at least 16px, so iOS Safari does not zoom the page on focus. |
| [`responsive/no-fixed-wide-width`](../rules/responsive/no-fixed-wide-width/rule.md) | serious | static | No layout box gets a fixed width wider than 320 CSS px; cap it with max-width or min(100%, …) so the page reflows on narrow screens. |
| [`responsive/no-hover-only`](../rules/responsive/no-hover-only/rule.md) | serious | static | Nothing is revealed on hover alone; content and controls shown on hover also show on keyboard focus and are reachable on touch. |
| [`responsive/no-viewport-font-size`](../rules/responsive/no-viewport-font-size/rule.md) | serious | static | Text is never sized with viewport units alone (font-size 5vw); fluid type mixes in rem, as in clamp(1rem, 0.9rem + 1vw, 1.5rem). |
| [`responsive/orientation`](../rules/responsive/orientation/rule.md) | serious | manual | The page works in portrait and landscape; it never locks the orientation or asks people to rotate unless one orientation is essential. |
| [`responsive/reflow`](../rules/responsive/reflow/rule.md) | serious | manual | The page reads without sideways scrolling at 320 CSS px and 400% zoom; only tables, maps and similar may scroll both ways. |
| [`responsive/safe-area`](../rules/responsive/safe-area/rule.md) | moderate | static | A page that asks for viewport-fit=cover keeps its content inside the safe area with env(). |
| [`responsive/viewport-meta`](../rules/responsive/viewport-meta/rule.md) | serious | static | Every HTML document has &lt;meta name="viewport" content="width=device-width, initial-scale=1">. |

## sass

| Rule | Severity | Check | In one sentence |
| --- | --- | --- | --- |
| [`sass/custom-properties-for-themes`](../rules/sass/custom-properties-for-themes/rule.md) | minor | manual | Values that change at run time (themes, dark mode, user settings) are CSS custom properties; Sass variables are for build-time constants. |
| [`sass/math-div`](../rules/sass/math-div/rule.md) | minor | static | Divide with math.div() in Sass; a slash between Sass values is becoming a list separator, as it is in CSS. |
| [`sass/no-extend-class`](../rules/sass/no-extend-class/rule.md) | minor | static | Extend only placeholder selectors (%name), or use a mixin; @extend of a real class copies selectors everywhere it appears. |
| [`sass/no-global-builtins`](../rules/sass/no-global-builtins/rule.md) | minor | static | Call Sass built-in functions through their module (map.get, math.div, string.index) after @use "sass:...", not as globals. |
| [`sass/no-import`](../rules/sass/no-import/rule.md) | moderate | static | Load Sass files with @use and @forward, not @import, which is deprecated and will be removed in Dart Sass 3. |
| [`sass/no-legacy-color-functions`](../rules/sass/no-legacy-color-functions/rule.md) | minor | static | Adjust colours with color.scale or color.adjust (and read channels with color.channel), not darken, lighten, fade-out and the like. |
| [`sass/no-node-sass`](../rules/sass/no-node-sass/rule.md) | moderate | static | Compile Sass with Dart Sass (the sass or sass-embedded package), never node-sass, which is deprecated LibSass. |
| [`sass/rem-helper`](../rules/sass/rem-helper/rule.md) | minor | static | Sizes are converted with the project's {{rem-function.name\|px-to-rem function}}, never by dividing by a hard-coded base by hand. |

## security

| Rule | Severity | Check | In one sentence |
| --- | --- | --- | --- |
| [`security/csp-meta-ignored`](../rules/security/csp-meta-ignored/rule.md) | moderate | static | frame-ancestors, report-uri, sandbox and X-Frame-Options are sent as HTTP headers; in a meta tag they do nothing. |
| [`security/csp-strict`](../rules/security/csp-strict/rule.md) | moderate | browser | Production pages send a strict Content Security Policy (nonces or hashes with strict-dynamic, object-src none, base-uri none). |
| [`security/https-only`](../rules/security/https-only/rule.md) | serious | browser | Every page and every resource it loads use HTTPS; no mixed content and no http:// links to your own site. |
| [`security/no-eval`](../rules/security/no-eval/rule.md) | serious | static | Front-end code never runs strings as code - no eval, new Function or string arguments to setTimeout and setInterval. |
| [`security/no-secrets-in-client-env`](../rules/security/no-secrets-in-client-env/rule.md) | critical | static | Secrets never use a client-exposed environment prefix (NEXT_PUBLIC_, VITE_, PUBLIC_, NUXT_PUBLIC_); they stay on the server. |
| [`security/postmessage-origin`](../rules/security/postmessage-origin/rule.md) | serious | static | postMessage names an exact target origin, and every window message listener checks event.origin against an allowlist. |
| [`security/raw-html-sink`](../rules/security/raw-html-sink/rule.md) | serious | static | Never pass user or remote data to a raw HTML sink (innerHTML, dangerouslySetInnerHTML, v-html, {@html}) without sanitizing it. |
| [`security/sri-cdn`](../rules/security/sri-cdn/rule.md) | moderate | static | Versioned files from a public CDN carry Subresource Integrity (integrity plus crossorigin), or are self-hosted. |
| [`security/window-open-noopener`](../rules/security/window-open-noopener/rule.md) | minor | static | window.open for another site passes "noopener" (and "noreferrer" when needed) so the new page cannot control yours. |

## seo

| Rule | Severity | Check | In one sentence |
| --- | --- | --- | --- |
| [`seo/canonical-valid`](../rules/seo/canonical-valid/rule.md) | moderate | static | A page has at most one rel="canonical", in the head, with an absolute URL of an indexable page and no fragment. |
| [`seo/hreflang-valid`](../rules/seo/hreflang-valid/rule.md) | moderate | static | hreflang values are ISO 639-1 language codes with an optional script and ISO 3166-1 region (or x-default), linking absolute URLs. |
| [`seo/http-status`](../rules/seo/http-status/rule.md) | moderate | browser | Missing pages return 404 or 410, moved pages 301 or 308, and a client-rendered error view is not served with 200. |
| [`seo/indexable`](../rules/seo/indexable/rule.md) | serious | browser | Pages meant to rank are crawlable and carry no noindex (meta robots or X-Robots-Tag) in production. |
| [`seo/jsonld-required`](../rules/seo/jsonld-required/rule.md) | moderate | static | Structured data has the properties Google requires for its type. |
| [`seo/jsonld-type-supported`](../rules/seo/jsonld-type-supported/rule.md) | minor | static | Structured data for rich results uses types in Google's current search gallery, not retired ones such as FAQPage or HowTo. |
| [`seo/jsonld-valid`](../rules/seo/jsonld-valid/rule.md) | moderate | static | Every JSON-LD block is valid JSON with "@context" "https://schema.org" and a schema.org @type. |
| [`seo/meta-description`](../rules/seo/meta-description/rule.md) | moderate | static | Each indexable page has its own meta description that summarises that page. |
| [`seo/og-absolute-url`](../rules/seo/og-absolute-url/rule.md) | minor | static | Open Graph and social image and URL tags (og:image, og:url, twitter:image) use absolute https URLs. |
| [`seo/title-unique`](../rules/seo/title-unique/rule.md) | minor | manual | Each page has its own descriptive title, page topic first and site name last, in the page's language. |

## solid

| Rule | Severity | Check | In one sentence |
| --- | --- | --- | --- |
| [`solid/async-boundaries`](../rules/solid/async-boundaries/rule.md) | moderate | manual | Async values in Solid have a Loading boundary near them and an Errored boundary above. |
| [`solid/effect-split`](../rules/solid/effect-split/rule.md) | serious | static | In Solid 2 createEffect takes two functions, one that reads and one that acts. |
| [`solid/for-over-map`](../rules/solid/for-over-map/rule.md) | moderate | static | Lists of a Solid view use For, not map, so unchanged rows keep their DOM nodes. |
| [`solid/native-attributes`](../rules/solid/native-attributes/rule.md) | moderate | static | Solid JSX uses the names of HTML: class, for and tabindex, not className, htmlFor and tabIndex. |
| [`solid/no-destructured-props`](../rules/solid/no-destructured-props/rule.md) | serious | static | Solid components read props.name; they never destructure props. |
| [`solid/no-removed-api`](../rules/solid/no-removed-api/rule.md) | serious | static | Solid 2 code does not use the imports and attributes that version 2 removed. |

## state

| Rule | Severity | Check | In one sentence |
| --- | --- | --- | --- |
| [`state/fetch-effect-cleanup`](../rules/state/fetch-effect-cleanup/rule.md) | moderate | static | An effect that fetches into state returns a cleanup that ignores or aborts stale responses. |
| [`state/immer-mutate-or-return`](../rules/state/immer-mutate-or-return/rule.md) | serious | static | A Redux Toolkit or Immer reducer either mutates the draft or returns a new state, never both; no arrow that returns a mutation. |
| [`state/invalidate-after-mutation`](../rules/state/invalidate-after-mutation/rule.md) | moderate | manual | After a mutation succeeds, invalidate or update every cached query it changed, so lists and details show the new data. |
| [`state/no-server-state-in-store`](../rules/state/no-server-state-in-store/rule.md) | moderate | manual | Data fetched from a server lives in the framework's loader or a server-state cache, not copied into a client store. |
| [`state/pinia-store-to-refs`](../rules/state/pinia-store-to-refs/rule.md) | serious | static | State and getters taken out of a Pinia store go through storeToRefs(); plain destructuring freezes them at their first value. |
| [`state/query-client-stable`](../rules/state/query-client-stable/rule.md) | serious | static | The QueryClient is created once - in useState(() => new QueryClient()) or a module helper - never in a component's render. |
| [`state/query-error-state`](../rules/state/query-error-state/rule.md) | moderate | static | A component that reads a query (TanStack Query, SWR) also reads its error and shows it; it never renders only data. |
| [`state/query-key-deps`](../rules/state/query-key-deps/rule.md) | serious | static | A TanStack Query key holds every variable its query function reads, so a new id fetches new data instead of showing the old. |
| [`state/query-object-syntax`](../rules/state/query-object-syntax/rule.md) | serious | static | TanStack Query 5 hooks take one options object; the v4 positional form useQuery(key, fn) and useMutation(fn) no longer works. |
| [`state/redux-toolkit`](../rules/state/redux-toolkit/rule.md) | minor | static | New and maintained Redux code uses Redux Toolkit's configureStore and createSlice, not the legacy createStore. |
| [`state/selector-stable-result`](../rules/state/selector-stable-result/rule.md) | serious | static | A store selector returns existing values, not a new object or array on every call; pick fields one by one or use useShallow or shallowEqual. |
| [`state/server-state-cache`](../rules/state/server-state-cache/rule.md) | moderate | manual | Server data comes from the framework loader or a server-state library, not fetch plus useState and loading flags in each component. |
| [`state/url-state`](../rules/state/url-state/rule.md) | minor | manual | State a person would share, bookmark or restore with Back (filters, sort, page, selected tab, search) lives in the URL. |

## svelte

| Rule | Severity | Check | In one sentence |
| --- | --- | --- | --- |
| [`svelte/derived-not-effect`](../rules/svelte/derived-not-effect/rule.md) | moderate | static | A value computed from state is a $derived, not a $state that an $effect keeps in sync. |
| [`svelte/each-key`](../rules/svelte/each-key/rule.md) | moderate | static | An each block whose items hold state (inputs, bindings, components, transitions) is keyed by a unique id, never by the index. |
| [`svelte/kit-app-state`](../rules/svelte/kit-app-state/rule.md) | moderate | static | Read page, navigating and updated from $app/state, not the $app/stores module that SvelteKit 3 removed. |
| [`svelte/kit-form-actions`](../rules/svelte/kit-form-actions/rule.md) | moderate | static | A SvelteKit form posts to a form action (method and action) and is enhanced with use:enhance, not handled only by onsubmit. |
| [`svelte/kit-load-waterfall`](../rules/svelte/kit-load-waterfall/rule.md) | moderate | manual | A load function starts independent requests together and awaits parent() only after them, so data does not load in a chain. |
| [`svelte/kit-page-title`](../rules/svelte/kit-page-title/rule.md) | serious | static | Every SvelteKit page sets its own descriptive title in svelte:head, or its layout renders a title from page data. |
| [`svelte/kit-shared-server-state`](../rules/svelte/kit-shared-server-state/rule.md) | serious | static | Server code of a SvelteKit app never keeps per-request data in module-level variables; the module is shared by every user. |
| [`svelte/no-legacy-syntax`](../rules/svelte/no-legacy-syntax/rule.md) | minor | static | New Svelte 5 code uses runes and the new syntax, not export let, $:, on:event, slot or svelte:component. |
| [`svelte/props-derived`](../rules/svelte/props-derived/rule.md) | moderate | static | A top-level value computed from props is a $derived; a plain let or const keeps only the first value. |
| [`svelte/window-events`](../rules/svelte/window-events/rule.md) | minor | static | Listen to window and document events with svelte:window and svelte:document, not addEventListener in $effect or onMount. |

## tailwind

| Rule | Severity | Check | In one sentence |
| --- | --- | --- | --- |
| [`tailwind/components-over-apply`](../rules/tailwind/components-over-apply/rule.md) | minor | manual | Remove repeated class lists with a component, a loop or a partial; keep @apply for small cases and third-party markup. |
| [`tailwind/conflicting-utilities`](../rules/tailwind/conflicting-utilities/rule.md) | minor | static | One element never carries two utilities that set the same property under the same variant (p-2 p-4, flex grid). |
| [`tailwind/hover-only-reveal`](../rules/tailwind/hover-only-reveal/rule.md) | moderate | static | Content or controls revealed with hover: are also revealed on focus (focus-within:, group-focus-within:), never on hover alone. |
| [`tailwind/motion-safe`](../rules/tailwind/motion-safe/rule.md) | minor | static | Decorative Tailwind animations (animate-bounce, animate-ping, animate-pulse) run under motion-safe: or stop under motion-reduce:. |
| [`tailwind/no-dynamic-class`](../rules/tailwind/no-dynamic-class/rule.md) | moderate | static | Write every Tailwind class as a complete string; never build one from fragments such as bg-${color}-500. |
| [`tailwind/no-preprocessor`](../rules/tailwind/no-preprocessor/rule.md) | moderate | static | Do not run Tailwind CSS 4 through Sass, Less or Stylus; use plain CSS with native nesting and variables. |
| [`tailwind/sr-only-label`](../rules/tailwind/sr-only-label/rule.md) | serious | static | The only text of a button or link is never hidden with hidden; use sr-only (with md:not-sr-only to show it on wider screens). |
| [`tailwind/theme-tokens`](../rules/tailwind/theme-tokens/rule.md) | minor | static | An arbitrary value used again and again (bg-[#0a7a3e], p-[18px]) becomes a theme variable in @theme with its own utility. |
| [`tailwind/v4-entry`](../rules/tailwind/v4-entry/rule.md) | moderate | static | In Tailwind CSS 4, load Tailwind with @import "tailwindcss" and a legacy JS config with @config; @tailwind directives do nothing. |

## test

| Rule | Severity | Check | In one sentence |
| --- | --- | --- | --- |
| [`test/await-user-event`](../rules/test/await-user-event/rule.md) | serious | static | Every user-event call in a test is awaited. |
| [`test/axe-in-e2e`](../rules/test/axe-in-e2e/rule.md) | moderate | manual | End-to-end tests run an axe scan with the WCAG tags you target on each key page and state, and fail on violations. |
| [`test/axe-per-state`](../rules/test/axe-per-state/rule.md) | serious | manual | The axe scan runs in each state of a page: menu open, dialog open, form with errors, dark theme. |
| [`test/keyboard-walkthrough`](../rules/test/keyboard-walkthrough/rule.md) | serious | manual | Each main task has one end-to-end test that uses only the keyboard. |
| [`test/no-fixed-wait`](../rules/test/no-fixed-wait/rule.md) | moderate | static | Tests wait for conditions, never for a fixed time (no waitForTimeout, cy.wait(ms) or setTimeout sleeps). |
| [`test/no-focused-tests`](../rules/test/no-focused-tests/rule.md) | serious | static | No focused tests (.only, fit, fdescribe) are committed; they silently skip the rest of the suite. |
| [`test/query-by-role`](../rules/test/query-by-role/rule.md) | minor | manual | Tests find elements the way users do - getByRole with a name first, then label and text; test ids only as a last resort. |
| [`test/visual-determinism`](../rules/test/visual-determinism/rule.md) | moderate | manual | Screenshots are taken in one fixed environment, with time, data, fonts and motion held still. |
| [`test/visual-states`](../rules/test/visual-states/rule.md) | moderate | manual | Visual tests cover the states of a component, not only its default look. |
| [`test/web-first-assertions`](../rules/test/web-first-assertions/rule.md) | moderate | static | Playwright tests assert with auto-retrying web-first matchers (toBeVisible, toHaveText), not on values read once. |

## tooling

| Rule | Severity | Check | In one sentence |
| --- | --- | --- | --- |
| [`tooling/a11y-lint`](../rules/tooling/a11y-lint/rule.md) | minor | manual | The linter runs the framework's accessibility rules (jsx-a11y, vuejs-accessibility, angular-eslint template, Svelte a11y warnings). |
| [`tooling/console-clean`](../rules/tooling/console-clean/rule.md) | minor | browser | Pages log no errors and use no deprecated browser APIs, as seen in the console on load and in the main flows. |
| [`tooling/eslint-flat-config`](../rules/tooling/eslint-flat-config/rule.md) | moderate | manual | ESLint is configured in eslint.config.* (flat config); .eslintrc files and .eslintignore are migrated, not kept beside it. |
| [`tooling/ignore-with-reason`](../rules/tooling/ignore-with-reason/rule.md) | moderate | manual | Every fs-ignore comment names the rule id it silences and says why; a bare fs-ignore silences every rule on the line. |
| [`tooling/manifest-complete`](../rules/tooling/manifest-complete/rule.md) | moderate | static | The web app manifest has a name, a start_url, a display mode and icons of 192 and 512 pixels. |
| [`tooling/offline-fallback`](../rules/tooling/offline-fallback/rule.md) | moderate | manual | An installed app shows its own page when the network is gone, never the browser's error. |
| [`tooling/one-lockfile`](../rules/tooling/one-lockfile/rule.md) | moderate | manual | A project has exactly one committed lockfile, and CI installs from it with the frozen command (npm ci, pnpm install --frozen-lockfile). |
| [`tooling/sw-update`](../rules/tooling/sw-update/rule.md) | serious | manual | A new version of a service worker reaches people: they are told, or the next visit has it. |
| [`tooling/typecheck-separately`](../rules/tooling/typecheck-separately/rule.md) | moderate | manual | A TypeScript project runs a separate type check (tsc --noEmit, vue-tsc, svelte-check, astro check) in CI; the bundler does not. |
| [`tooling/use-project-scripts`](../rules/tooling/use-project-scripts/rule.md) | minor | manual | Run checks through the project's own scripts and package manager; never install tools globally or switch package managers. |

## ts

| Rule | Severity | Check | In one sentence |
| --- | --- | --- | --- |
| [`ts/isolated-modules`](../rules/ts/isolated-modules/rule.md) | minor | static | A Vite project's tsconfig sets isolatedModules or verbatimModuleSyntax, so code the bundler compiles file by file type-checks the same way. |
| [`ts/no-deprecated-options`](../rules/ts/no-deprecated-options/rule.md) | moderate | static | A TypeScript 6 or 7 tsconfig uses no option deprecated in 6.0 and removed in 7.0 (baseUrl, moduleResolution node, target es5). |
| [`ts/no-explicit-any`](../rules/ts/no-explicit-any/rule.md) | moderate | static | Type values with a real type or unknown (then narrow), never any. |
| [`ts/no-ts-ignore`](../rules/ts/no-ts-ignore/rule.md) | minor | static | Silence a type error with @ts-expect-error and a reason, never @ts-ignore or @ts-nocheck. |
| [`ts/strict`](../rules/ts/strict/rule.md) | moderate | static | TypeScript runs with strict on; no config turns strict or one of its checks (strictNullChecks, noImplicitAny...) off. |
| [`ts/validate-untrusted`](../rules/ts/validate-untrusted/rule.md) | moderate | static | Data from outside the program (fetch, JSON.parse, storage) is validated at run time, not given a type with as or an annotation. |

## ui

| Rule | Severity | Check | In one sentence |
| --- | --- | --- | --- |
| [`ui/angular-aria-name`](../rules/ui/angular-aria-name/rule.md) | serious | static | A listbox, toolbar, tree, grid or tab list of Angular Aria has a name. |
| [`ui/as-child-single`](../rules/ui/as-child-single/rule.md) | serious | static | A part with asChild has exactly one element as its child. |
| [`ui/base-ui-render`](../rules/ui/base-ui-render/rule.md) | serious | static | Base UI parts are composed with the render prop; asChild does nothing there. |
| [`ui/bits-child-props`](../rules/ui/bits-child-props/rule.md) | serious | static | A child snippet of Bits UI spreads the props it receives on its element. |
| [`ui/dialog-title`](../rules/ui/dialog-title/rule.md) | serious | static | The content of a library dialog has its Title part, visible or visually hidden. |
| [`ui/field-label-part`](../rules/ui/field-label-part/rule.md) | serious | static | A field of a component library has its Label part, or an aria-label. |
| [`ui/icon-button-label`](../rules/ui/icon-button-label/rule.md) | serious | static | A Button with an icon size has a name in aria-label or visually hidden text. |
| [`ui/keep-part-structure`](../rules/ui/keep-part-structure/rule.md) | serious | manual | Wrappers around library parts pass on the ref, all props and the state attributes. |
| [`ui/library-icon-button-name`](../rules/ui/library-icon-button-name/rule.md) | serious | static | An icon button of Vuetify or PrimeVue has an aria-label. |
| [`ui/one-primitive-library`](../rules/ui/one-primitive-library/rule.md) | moderate | manual | A project builds its dialogs, menus and popovers on one library of primitives. |
| [`ui/portal-stacking`](../rules/ui/portal-stacking/rule.md) | moderate | manual | Portalled layers stand above the page without z-index battles: the app root has its own stacking context. |
| [`ui/primevue-old-names`](../rules/ui/primevue-old-names/rule.md) | serious | static | PrimeVue components are imported by their present names. |

## ux

| Rule | Severity | Check | In one sentence |
| --- | --- | --- | --- |
| [`ux/button-verb`](../rules/ux/button-verb/rule.md) | moderate | manual | A button names its action with a verb and an object: "Send invoice", not "OK" or "Submit". |
| [`ux/confirm-destructive`](../rules/ux/confirm-destructive/rule.md) | serious | manual | An action that destroys data can be undone, or asks first and names what will be lost. |
| [`ux/current-location`](../rules/ux/current-location/rule.md) | moderate | manual | Each page shows where it is: in the menu, in its heading, in its title and in its address. |
| [`ux/disabled-submit`](../rules/ux/disabled-submit/rule.md) | moderate | static | The submit button stays enabled; submitting shows what is missing. |
| [`ux/empty-state`](../rules/ux/empty-state/rule.md) | moderate | manual | An empty list says why it is empty and offers the next step. |
| [`ux/error-recovery`](../rules/ux/error-recovery/rule.md) | serious | manual | When something fails, the person reads what happened, what was kept and what to do now. |
| [`ux/filters-visible`](../rules/ux/filters-visible/rule.md) | moderate | manual | Active filters are visible, removable one by one, and kept in the address. |
| [`ux/first-run`](../rules/ux/first-run/rule.md) | moderate | manual | The first visit leads to one useful result; help appears where it is needed, not as a tour. |
| [`ux/keep-input`](../rules/ux/keep-input/rule.md) | serious | manual | Typed text survives an error, a reload, the back button and an expired session. |
| [`ux/loading-state`](../rules/ux/loading-state/rule.md) | moderate | manual | Waiting shows the shape of what comes, keeps the old content when it can, and is announced. |
| [`ux/no-reset-button`](../rules/ux/no-reset-button/rule.md) | minor | static | A form has no reset button next to submit. |
| [`ux/no-results`](../rules/ux/no-results/rule.md) | moderate | manual | A search without results repeats the query, says what to change and offers a way on. |
| [`ux/permission-on-gesture`](../rules/ux/permission-on-gesture/rule.md) | serious | browser | The page asks for location, notifications or the camera only after the person starts something that needs it. |
| [`ux/plain-errors`](../rules/ux/plain-errors/rule.md) | serious | manual | An error text says how to fix the field, in the words of its label, without blame. |
| [`ux/refresh-in-place`](../rules/ux/refresh-in-place/rule.md) | moderate | manual | Live data updates in place, shows its age, and never moves what the person is using. |
| [`ux/review-before-submit`](../rules/ux/review-before-submit/rule.md) | moderate | manual | A form with money, contracts or several steps ends with a page that shows the answers. |
| [`ux/search-suggestions`](../rules/ux/search-suggestions/rule.md) | moderate | manual | Suggestions complete the query, follow the last keystroke and never take over the Enter key. |
| [`ux/success-feedback`](../rules/ux/success-feedback/rule.md) | moderate | manual | After an action the page shows its result where the person is looking, and what happens next. |
| [`ux/validation-timing`](../rules/ux/validation-timing/rule.md) | moderate | manual | A field is checked when the person leaves it or submits, not while they still type. |
| [`ux/visible-navigation`](../rules/ux/visible-navigation/rule.md) | moderate | manual | The main destinations are visible where there is room; a menu button is for small screens. |

## vue

| Rule | Severity | Check | In one sentence |
| --- | --- | --- | --- |
| [`vue/computed-pure`](../rules/vue/computed-pure/rule.md) | moderate | static | A computed getter only derives a value - no async work, no requests and no changes to other state. |
| [`vue/detailed-props`](../rules/vue/detailed-props/rule.md) | minor | static | Declare props with their types (an object with type, or a TypeScript type), not as a bare array of names. |
| [`vue/link-for-navigation`](../rules/vue/link-for-navigation/rule.md) | moderate | static | Navigate with RouterLink or NuxtLink, not a button whose click handler only calls router.push or navigateTo. |
| [`vue/multi-word-names`](../rules/vue/multi-word-names/rule.md) | minor | static | Name components with two or more words (TodoItem, not Item); App, pages and layouts are exempt. |
| [`vue/no-index-key`](../rules/vue/no-index-key/rule.md) | moderate | static | A v-for key comes from the item's data, not from the loop index, when the list can change. |
| [`vue/no-mutating-props`](../rules/vue/no-mutating-props/rule.md) | moderate | static | A component never changes its props (or objects and arrays inside them); it emits an event or keeps a local copy. |
| [`vue/no-reactivity-loss`](../rules/vue/no-reactivity-loss/rule.md) | moderate | static | Never destructure or reassign a reactive() object; use toRefs, a ref, or change its properties. |
| [`vue/no-v-if-with-v-for`](../rules/vue/no-v-if-with-v-for/rule.md) | moderate | static | Never put v-if and v-for on the same element; filter in a computed list or move v-if to a wrapper. |
| [`vue/ref-value-in-script`](../rules/vue/ref-value-in-script/rule.md) | moderate | static | In script code, read and compare a ref or computed through .value; the ref object itself is always truthy. |
| [`vue/require-v-for-key`](../rules/vue/require-v-for-key/rule.md) | moderate | static | Every v-for gives its items a :key from the data; on a template v-for the key goes on the template tag. |

## webc

| Rule | Severity | Check | In one sentence |
| --- | --- | --- | --- |
| [`webc/aria-idrefs-same-tree`](../rules/webc/aria-idrefs-same-tree/rule.md) | serious | manual | id references (for, aria-labelledby, aria-describedby, aria-controls) point at an element in the same DOM tree, not across a shadow root. |
| [`webc/constructor-no-attributes`](../rules/webc/constructor-no-attributes/rule.md) | serious | static | A custom element constructor never reads or adds attributes or children; do that in connectedCallback. |
| [`webc/form-associated`](../rules/webc/form-associated/rule.md) | serious | manual | A custom form control is form-associated (formAssociated and attachInternals) and reports its value and validity to the form. |
| [`webc/host-hidden`](../rules/webc/host-hidden/rule.md) | moderate | static | Shadow styles that give :host a display also add :host([hidden]) { display none }, or the hidden attribute stops working. |
| [`webc/lit-class-fields`](../rules/webc/lit-class-fields/rule.md) | serious | static | In JavaScript, a Lit reactive property is never also declared as a class field; the field hides Lit's accessor and updates stop. |
| [`webc/lit-immutable-updates`](../rules/webc/lit-immutable-updates/rule.md) | moderate | static | A Lit reactive array is replaced, not mutated in place (push, splice, sort), unless requestUpdate() follows. |
| [`webc/lit-unsafe-html`](../rules/webc/lit-unsafe-html/rule.md) | serious | static | Lit's unsafeHTML, unsafeSVG and unsafeStatic only receive strings the developer wrote or sanitized, never data. |
| [`webc/no-customized-builtins`](../rules/webc/no-customized-builtins/rule.md) | moderate | static | Build autonomous custom elements that wrap a native element; do not extend built-ins with is=, which Safari does not support. |
| [`webc/valid-name`](../rules/webc/valid-name/rule.md) | serious | static | A custom element name is lowercase, starts with a letter, contains a hyphen and is not a reserved name, or define() throws. |
