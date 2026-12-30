import { createEffect } from 'solid-js'
import { render } from 'solid-js/web'

export function Title(props) {
  createEffect(() => (document.title = props.title))
  return <h1>{props.title}</h1>
}
