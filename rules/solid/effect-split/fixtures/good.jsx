import { createEffect } from 'solid-js'
import { render } from '@solidjs/web'

export function Title(props) {
  createEffect(
    () => props.title,
    (title) => {
      document.title = title
    }
  )
  return <h1>{props.title}</h1>
}
