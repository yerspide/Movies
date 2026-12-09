import { useVuelidate } from '@vuelidate/core'
import type { AuthMode } from '~/types/form.d'

import { useAuthFormRules } from '~/composables/auth/form-rules'
import { getFormInitialValue } from '~/utils/auth'

export function useAuthForm() {
  const mode = ref<AuthMode>('auth')
  const isAuthMode = computed(() => mode.value === 'auth')
  const isRegMode = computed(() => mode.value === 'reg')

  const form = reactive(getFormInitialValue())
  const isSomeFieldFilled = computed(() => Object.values(form).some(Boolean))

  const { getRuleByKeys } = useAuthFormRules({ condition: isRegMode })

  const formRules = getRuleByKeys(['firstName', 'lastName', 'email', 'password'])

  const v$ = useVuelidate(formRules, form)

  const hasError = computed(() => v$.value.$invalid)

  function clearForm() {
    Object.assign(form, getFormInitialValue())
  }

  return {
    v$,
    form,
    mode,
    isAuthMode,
    isRegMode,
    isSomeFieldFilled,
    hasError,
    clearForm
  }
}
