import { createResource, Suspense } from 'solid-js'
import { render } from 'solid-js/web'
import { Portal } from '@solidjs/web'

export const Menu = (props) => <nav classList={{ open: props.open }}>{props.children}</nav>
