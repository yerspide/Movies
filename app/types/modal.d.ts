import type { Component, InjectionKey, Ref, ShallowRef } from 'vue'

type Props = Record<string, unknown>

export interface ModalInstanceController {
  active: Ref<boolean>
  component: ShallowRef<Component | undefined>
  props: ShallowRef<Props | undefined>
  setComponent: (component: Component) => void
  open: (props?: Props) => void
  close: () => void
  toggle: (props?: Props) => void
}
