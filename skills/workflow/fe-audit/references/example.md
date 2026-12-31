# Worked example: a report that somebody will act on

The task: "Audit the shop and tell us what to do." The first answer was a list of 140 lines.

## Bad

```html
<ul>
  <li><img src="/a.jpg" width="80" height="80"></li>
  <li><img src="/b.jpg" width="80" height="80"></li>
  <li><img src="/c.jpg" width="80" height="80"></li>
</ul>
```

The audit reports `a11y/img-alt`.

## Good

```html
<ul>
  <li><img src="/a.jpg" width="80" height="80" alt="Bowl"></li>
  <li><img src="/b.jpg" width="80" height="80" alt="Stool"></li>
  <li><img src="/c.jpg" width="80" height="80" alt="Lamp"></li>
</ul>
```

## Why

- These are three lines in the report and one repair: the component of the list. Say it once, with the three places.
- The order is by harm: first what stops somebody from buying, then what makes it harder, then the rest.
- What a script cannot know is asked of a person: does the text match the picture, does the order make sense?
- Every finding has the rule, the file and the line, so nobody has to believe it.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --json` was read, not only its last line.
- [ ] `audit --url` ran on the start page and on one page of each kind, if a server is allowed.
- [ ] Findings with one cause stand together.
- [ ] The report says what was not checked.
- [ ] After the repairs the same command ran again, and both numbers are in the answer.
