import type { ModalInstanceController } from '~/types/modal'

export const MAIN_MODAL_KEY: InjectionKey<ModalInstanceController> = Symbol('SharedModal')
