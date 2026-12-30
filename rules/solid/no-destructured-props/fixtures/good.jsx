export function Price(props) {
  return <b>{props.value}</b>
}
const toLabel = ({ name, size }) => `${name} ${size}`
export const Row = (props) => {
  const { t } = useI18n()
  return (
    <For each={props.items}>{(item) => <li title={t('row')}>{toLabel(item)}</li>}</For>
  )
}
