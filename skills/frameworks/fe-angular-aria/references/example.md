# Worked example: a list to choose from

The task: "Let people pick several rooms from a list, with Angular Aria."

## Bad

```html src/app/rooms.component.html
<div ngListbox [multi]="true">
  @for (room of rooms(); track $index) {
    <div ngOption [value]="room.id" [label]="room.name">{{ room.name }}</div>
  }
</div>
```

The audit reports `ui/angular-aria-name`.

## Good

```html src/app/rooms.component.html
<h2 id="rooms-title">Rooms</h2>
<ul ngListbox aria-labelledby="rooms-title" [multi]="true" [(values)]="chosen">
  @for (room of rooms(); track room.id) {
    <li ngOption [value]="room.id" [label]="room.name">{{ room.name }}</li>
  }
</ul>
<p role="status">{{ chosen().length }} chosen</p>
```

## Why

- The directive brings the role, the keys and the state. The name has to come from you, because only you know what the list is for.
- With `$index` a new room at the top takes over the selection of the old one.
- The styles use `[aria-selected="true"]`, so the look cannot differ from what is announced.

## Checklist

- [ ] `npx github:dawidolko/frontend-skills audit --changed` reports no `ui/angular-aria-name`.
- [ ] Arrow keys move, Space chooses, letters jump to a room.
- [ ] The chosen rooms are visible without colour, for example with a tick.
- [ ] For one choice out of few, radio buttons were considered first.
