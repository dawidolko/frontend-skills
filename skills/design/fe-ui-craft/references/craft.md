# Visual craft reference

Depth for `fe-ui-craft`. Rule ids in brackets: `frontend-skills explain <id>`.

## Hierarchy

The eye goes to what differs. Each tool below makes a difference; using all of them on one element shouts, using none leaves a grey page.

| Tool | Strong step | Quiet step | Mistake |
| --- | --- | --- | --- |
| Size | 1.5 times the neighbour or more | 1.2 times | 16 beside 17 pixels |
| Weight | 400 to 700 | 400 to 600 | everything 600 |
| Colour | text colour to accent | text to quiet text | five greys nobody can tell apart |
| Space | twice the space around | one step more | the same gap everywhere |
| Position | top start | beside | the main action alone in the bottom end corner of a wide screen |

A label is less important than its value: make the label small and quiet, the value normal. Most generated interfaces do the opposite.

## Spacing [design/spacing-scale]

```css
:root {
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-12: 3rem;
  --space-16: 4rem;
  --space-section: clamp(3rem, 2rem + 5vw, 7rem);
}
```

| Relation | Step |
| --- | --- |
| Icon and its text | 2 |
| Label and field, title and subtitle | 1 to 2 |
| Items of one group | 3 to 4 |
| Groups in one panel | 6 to 8 |
| Sections of a page | section |

- The outer distance is larger than the inner one: a card with 24 pixels inside and 12 between cards falls apart.
- Put space on the parent with `gap`; the last item then needs no exception.
- A heading stands closer to the text it introduces than to the text before it.

## Composition: what the content is decides how it stands

Ask what people do with the items, then pick the form. Two neighbouring sections with the same form is a reason to ask again.

| People come to | Form | Not |
| --- | --- | --- |
| compare | table, numbers aligned to the end | cards |
| choose one by its picture | grid of pictures with name and price | cards with an icon and a sentence |
| find a known thing | list by name, search first | a slider |
| follow an order | numbered steps | three equal boxes |
| learn what needs them now | short list, most urgent first | four totals in tiles |
| read | one column of 60 to 75 characters | text in two boxes |

Give the one thing that only this product has (the timetable, the menu, the map, the meter) the largest place on the page.

## Alignment and shape

- Choose two or three vertical edges for the page and put everything on them.
- Optical beats mathematical: a play triangle looks centred when it is moved a little to its point; a capital letter in a badge needs less space below than above.
- An inner radius is the outer radius minus the padding between them, or the corners look pinched.
- One radius for controls, one for containers. A pill is a shape for tags and filters, not for everything.

## Depth

Space, then a hairline, then a background step, then a shadow. A shadow says "this floats above the page", so it belongs to menus, dialogs and dragged things. Two soft layers look more natural than one hard one:

```css
--shadow-raised: 0 1px 2px rgb(16 24 40 / 6%), 0 4px 12px rgb(16 24 40 / 8%);
```

In a dark theme shadows disappear; raised surfaces become lighter instead.

## The stock look, and what to do instead [design/own-direction]

Each of these is fine alone and for a reason. Four of them on one page say that nobody decided anything.

| Sign | Ask | Instead |
| --- | --- | --- |
| Purple to blue gradient, gradient headline | What does this colour have to do with the subject? | One colour taken from the product, its material or its history |
| Centred headline, two buttons, a floating screenshot | What does the visitor want in the first ten seconds? | Show the thing itself: a price, a search field, the live state, a photograph |
| Three cards with an icon tile on top | Are these three equally important? | One strong example and two lines of text; a table; a list with numbers that matter |
| Everything in rounded cards, cards inside cards | What does the border separate? | Space and headings |
| Near-black page with one glowing accent, or cream paper with a terracotta accent | Is it a choice or the default of the tool? | A light, ordinary surface with real content on it |
| The same sans serif as everywhere | What should the voice be? | A typeface chosen for the subject, or the system font on purpose |
| Badges such as "New" and "Powered by AI", rows of grey logos, invented numbers | Is it true, and does it help to decide? | One real customer sentence with a name, or nothing |
| Everything fades up while scrolling | What does the movement explain? | Motion only where something changes its place or state |
| Emoji in headings and on buttons | Would the brand write that by hand? | The icon set, or only words [design/emoji-icon] |

## One main action [design/one-primary]

| Level | Look | Use |
| --- | --- | --- |
| Main | filled with the action colour | once per view, once per dialog |
| Second | outline or tinted | the useful alternative |
| Third | text | cancel, less common actions |
| Dangerous | outline in the danger colour, filled only in the confirming dialog | delete, revoke |

Order in a form: main action first at the start edge, on the line where the fields begin. In a dialog follow the platform the product already follows, and keep it the same everywhere.

## Review list for a finished screen

1. Squint: is the first thing the right thing?
2. Cover the logo: could this be any other product?
3. Are there two sizes, two greys or two distances that are almost equal?
4. Does each line, box and shadow separate something?
5. What happens with no picture, a long name, one item, a hundred items?
6. Is any sentence true for every company? Delete it.
7. At 390 pixels: is the main action visible without scrolling, and does nothing touch the edge?
8. In the dark theme: is the hierarchy the same?

## Sources

- GOV.UK Design System, Spacing: https://design-system.service.gov.uk/styles/spacing/
- GOV.UK Design System, Button: https://design-system.service.gov.uk/components/button/
- U.S. Web Design System, Design tokens: https://designsystem.digital.gov/design-tokens/
- GOV.UK, Government Design Principles: https://www.gov.uk/guidance/government-design-principles
- W3C WAI, Page structure tutorial: https://www.w3.org/WAI/tutorials/page-structure/
