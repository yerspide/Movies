import type { Component, InjectionKey, Ref, ShallowRef } from 'vue'

export interface ModalInstanceController {
  active: Ref<boolean>
  component: ShallowRef<Component | undefined>
  props: ShallowRef<object | undefined>
  setComponent: (component: Component) => void
  open: (props?: object) => void
  close: () => void
  toggle: (props?: object) => void
}
