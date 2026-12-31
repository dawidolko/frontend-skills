# Worked example: a city field with suggestions

The task: "Suggest cities while someone types."

## Bad

```html
<label for="city">City</label>
<div role="combobox" aria-expanded="true" aria-controls="cities">
  <input id="city" type="text">
</div>
<ul id="cities" role="listbox">
  <li role="option"><a href="#">Rzeszów</a></li>
  <li role="option"><a href="#">Radom</a></li>
</ul>
```

The audit reports `a11y/combobox-on-input`, `a11y/option-no-interactive`. A person or the agent checks `a11y/combobox-keyboard`.

## Good

```html
<label for="city">City</label>
<input id="city" type="text" role="combobox" autocomplete="off" aria-autocomplete="list" aria-expanded="true" aria-controls="cities" aria-activedescendant="city-1">
<ul id="cities" role="listbox" aria-label="Cities">
  <li id="city-1" role="option" aria-selected="true">Rzeszów</li>
  <li id="city-2" role="option" aria-selected="false">Radom</li>
</ul>
<p role="status">2 cities. Use the arrow keys.</p>
```

## Why

- ARIA 1.2 puts `combobox` on the input itself. On a wrapper many screen readers do not connect the list with the field.
- An option cannot hold a link: the focus stays in the field and `aria-activedescendant` points at the option.
- The status line tells how many cities there are, because the list is not in the reading order at that moment.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `a11y/combobox-on-input` and no `a11y/option-no-interactive`.
- [ ] Down and Up move through the options, Enter chooses, Escape closes the list and keeps the text.
- [ ] What was typed can be sent also when it is not in the list, or the field says that it cannot.
- [ ] A plain `select` or an `input` with `datalist` was considered first.
