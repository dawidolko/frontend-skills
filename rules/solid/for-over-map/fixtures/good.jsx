const LINKS = ['Home', 'Shoes']

export const List = (props) => (
  <div>
    <ul>
      <For each={props.items}>{(item) => <li>{item.name}</li>}</For>
    </ul>
    <nav>{LINKS.map((name) => <a href={`/${name}`}>{name}</a>)}</nav>
    <p>{names().map((n) => n.trim()).join(', ')}</p>
  </div>
)
