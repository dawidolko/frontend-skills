import { createMemo, Loading } from 'solid-js'
import { render } from '@solidjs/web'

export const Menu = (props) => <nav class={{ open: props.open }}>{props.children}</nav>
