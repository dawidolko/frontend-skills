import { component$, useSignal, useVisibleTask$ } from '@builder.io/qwik'

export const Map = component$(() => {
  const host = useSignal()

  // The map library needs a real element and has no server version.
  useVisibleTask$(() => createMap(host.value))
  return <div ref={host} />
})
