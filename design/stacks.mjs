/*
 * The same few components for a framework, on top of components.css: plain typed React functions or Vue single-file
 * components. They hold the parts that are easy to get wrong: label, hint and error tied to the field, a dialog with a
 * name, a button that is not a submit by accident.
 */
const REACT = `/* Components of the design system for React 19. Import "./components.css" once, next to "./tokens.css". */
import { type ComponentProps, type ReactNode, useEffect, useId, useRef } from 'react'

const join = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(' ')

type ButtonProps = ComponentProps<'button'> & { look?: 'main' | 'quiet' | 'danger' }

export function Button({ look = 'main', type = 'button', className, ...rest }: ButtonProps) {
  return <button type={type} className={join('button', look !== 'main' && \`button-\${look}\`, className)} {...rest} />
}

type FieldProps = ComponentProps<'input'> & { label: string; hint?: string; error?: string }

export function Field({ label, hint, error, id, className, ...rest }: FieldProps) {
  const own = useId()
  const field = id ?? own
  const described = join(hint && \`\${field}-hint\`, error && \`\${field}-error\`)
  return (
    <div className="field">
      <label htmlFor={field}>{label}</label>
      {hint ? (
        <span className="hint" id={\`\${field}-hint\`}>
          {hint}
        </span>
      ) : null}
      <input id={field} className={join('input', className)} aria-invalid={error ? true : undefined} aria-describedby={described || undefined} {...rest} />
      {error ? (
        <p className="field-error" id={\`\${field}-error\`}>
          {error}
        </p>
      ) : null}
    </div>
  )
}

type DialogProps = { open: boolean; title: string; children: ReactNode; actions: ReactNode; onClose: () => void }

export function Dialog({ open, title, children, actions, onClose }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const id = useId()
  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])
  return (
    <dialog ref={ref} className="dialog" aria-labelledby={id} onClose={onClose}>
      <h2 id={id}>{title}</h2>
      {children}
      <div className="actions">{actions}</div>
    </dialog>
  )
}

export function Empty({ title, children, action }: { title: string; children: ReactNode; action?: ReactNode }) {
  return (
    <div className="empty">
      <h3>{title}</h3>
      <p>{children}</p>
      {action}
    </div>
  )
}

export function ErrorNotice({ title, children, action }: { title: string; children: ReactNode; action?: ReactNode }) {
  return (
    <div className="notice notice-danger" role="alert">
      <h3>{title}</h3>
      <p>{children}</p>
      {action}
    </div>
  )
}

export function State({ kind, children }: { kind: 'ok' | 'wait' | 'bad' | 'now'; children: ReactNode }) {
  return <span className={\`state state-\${kind}\`}>{children}</span>
}
`

const VUE = {
  'BaseButton.vue': `<script setup lang="ts">
withDefaults(defineProps<{ look?: 'main' | 'quiet' | 'danger'; type?: 'button' | 'submit' }>(), { look: 'main', type: 'button' })
</script>

<template>
  <button :type="type" class="button" :class="look !== 'main' && \`button-\${look}\`"><slot /></button>
</template>
`,
  'BaseField.vue': `<script setup lang="ts">
import { computed, useId } from 'vue'

defineOptions({ inheritAttrs: false })
const props = defineProps<{ label: string; hint?: string; error?: string }>()
const model = defineModel<string>()
const id = useId()
const described = computed(() => [props.hint && \`\${id}-hint\`, props.error && \`\${id}-error\`].filter(Boolean).join(' ') || undefined)
</script>

<template>
  <div class="field">
    <label :for="id">{{ label }}</label>
    <span v-if="hint" :id="\`\${id}-hint\`" class="hint">{{ hint }}</span>
    <input :id="id" v-model="model" class="input" :aria-invalid="error ? true : undefined" :aria-describedby="described" v-bind="$attrs">
    <p v-if="error" :id="\`\${id}-error\`" class="field-error">{{ error }}</p>
  </div>
</template>
`,
  'BaseDialog.vue': `<script setup lang="ts">
import { useId, useTemplateRef, watchPostEffect } from 'vue'

defineProps<{ title: string }>()
const open = defineModel<boolean>('open', { default: false })
const dialog = useTemplateRef<HTMLDialogElement>('dialog')
const id = useId()

watchPostEffect(() => {
  const el = dialog.value
  if (!el) return
  if (open.value && !el.open) el.showModal()
  if (!open.value && el.open) el.close()
})
</script>

<template>
  <dialog ref="dialog" class="dialog" :aria-labelledby="id" @close="open = false">
    <h2 :id="id">{{ title }}</h2>
    <slot />
    <div class="actions"><slot name="actions" /></div>
  </dialog>
</template>
`,
  'EmptyState.vue': `<script setup lang="ts">
defineProps<{ title: string }>()
</script>

<template>
  <div class="empty">
    <h3>{{ title }}</h3>
    <p><slot /></p>
    <slot name="action" />
  </div>
</template>
`,
  'ErrorNotice.vue': `<script setup lang="ts">
defineProps<{ title: string }>()
</script>

<template>
  <div class="notice notice-danger" role="alert">
    <h3>{{ title }}</h3>
    <p><slot /></p>
    <slot name="action" />
  </div>
</template>
`
}

export const STACKS = ['css', 'react', 'vue']

export function stackFiles(stack) {
  if (stack === 'react') return { 'components.tsx': REACT }
  return stack === 'vue' ? VUE : {}
}
