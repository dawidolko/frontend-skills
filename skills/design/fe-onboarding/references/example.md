# Worked example: the first minute in an app

The task: "Welcome new people to the shift planner."

## Bad

```js
window.addEventListener('load', () => {
  Notification.requestPermission()
  showTour(['Welcome!', 'This is the menu', 'This is the calendar', 'This is your profile', 'Enjoy!'])
})
```

The audit finds nothing here, because no script can judge it. A person or the agent checks `ux/first-run`, `ux/permission-on-gesture`.

## Good

```js
export function firstVisit(page) {
  page.show('One week with three made-up people is ready. Change a shift, or start your own week.')
  page.button('Start my week').addEventListener('click', () => page.open('/weeks/new'))
}

export function afterFirstShift(page) {
  const ask = page.button('Tell me when somebody changes a shift')
  ask.addEventListener('click', () => Notification.requestPermission(), { once: true })
}
```

## Why

- A question for notifications before anybody knows what they are for is refused, and the browser does not let you ask again.
- A tour explains things that nobody wants to do yet. An example week shows what a finished one looks like and can be touched.
- The question comes after the first shift, when there is a reason, and says what will be sent.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports nothing for the start of the app.
- [ ] From the first page to the first useful result: count the steps, and leave out one.
- [ ] Everything can be skipped, and what was skipped can be found later.
- [ ] Example data is marked and can be removed with one click.
