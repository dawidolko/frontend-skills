import { onMount, Suspense } from 'solid-js'
import { render } from 'solid-js/web'

export const Menu = (props) => <nav classList={{ open: props.open }}>{props.children}</nav>
