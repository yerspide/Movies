import type { Component } from 'vue'
import type { ComponentProps } from 'vue-component-type-helpers'
import { MAIN_MODAL_KEY } from '~/constants/modal'

export function useSharedModal<T extends Component>(component: T) {
  const modal = inject(MAIN_MODAL_KEY)

  if (!modal) {
    throw new Error('Модальное окно из app.vue не существует')
  }

  function open(props?: ComponentProps<T>) {
    modal?.setComponent(component)

    modal?.open(props)
  }

  function toggle(props?: ComponentProps<T>) {
    modal?.setComponent(component)

    modal?.toggle(props)
  }

  return {
    active: modal.active,
    open,
    close: modal.close,
    toggle
  }
}
