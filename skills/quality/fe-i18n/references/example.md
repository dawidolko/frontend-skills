# Worked example: a basket in Polish and English

The task: "Translate the basket."

## Bad

```jsx
export const Basket = ({ n, total, day, t }) => (
  <p>
    {t('you_have') + ' ' + n + ' ' + (n === 1 ? t('item') : t('items'))}, {total.toFixed(2) + ' zł'}, {day.toLocaleDateString()}
  </p>
)
```

The audit reports `i18n/intl-format`, `i18n/no-string-concat`, `i18n/explicit-locale`. A person or the agent checks `i18n/plural-rules`, `i18n/same-keys`.

## Good

```jsx
const texts = {
  en: { one: '{n} thing in the basket', other: '{n} things in the basket' },
  pl: { one: '{n} rzecz w koszyku', few: '{n} rzeczy w koszyku', many: '{n} rzeczy w koszyku', other: '{n} rzeczy w koszyku' }
}

export const Basket = ({ n, total, day, lang }) => {
  const form = new Intl.PluralRules(lang).select(n)
  const money = new Intl.NumberFormat(lang, { style: 'currency', currency: 'PLN' })
  const date = new Intl.DateTimeFormat(lang, { dateStyle: 'long' })
  return <p>{texts[lang][form].replace('{n}', n)}, {money.format(total)}, {date.format(day)}</p>
}
```

## Why

- Languages put words in another order. A translator needs the whole sentence, with a place for the number.
- Polish has more than one plural form: 1 plik, 2 pliki, 5 plików. `Intl.PluralRules` knows them all.
- `toLocaleDateString()` without a language takes the one of the machine. The server and the browser then write different dates.
- `Intl.NumberFormat` puts the currency where the language wants it, with the right comma.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no finding under `i18n/`.
- [ ] Every language file has the same keys.
- [ ] Tried with 0, 1, 2, 5, 12 and 22.
- [ ] `lang` stands on `html`, and on each part in another language.
- [ ] A text one third longer still fits.
