import { useVuelidate } from '@vuelidate/core'
import { Length } from '~/types/enum'
import type { AuthMode, AuthorizationForm } from '~/types/form.d'
import { getRuleEmail, getRuleMaxLength, getRuleMinLength, getRuleRequired } from '~/utils/validate'

import { getFormInitialValue } from '~/utils/auth'

export function useAuthForm() {
  const mode = ref<AuthMode>('auth')
  const isAuthMode = computed(() => mode.value === 'auth')
  const isRegMode = computed(() => mode.value === 'reg')

  const form = reactive(getFormInitialValue())

  const formRules: Record<keyof AuthorizationForm, unknown> = {
    firstName: {
      required: getRuleRequired({ condition: isRegMode }),
      min: getRuleMinLength(Length.TEXT),
      max: getRuleMaxLength(Length.MAX)
    },
    lastName: {
      required: getRuleRequired({ condition: isRegMode }),
      min: getRuleMinLength(Length.TEXT),
      max: getRuleMaxLength(Length.MAX)
    },
    email: {
      email: getRuleEmail(),
      required: getRuleRequired(),
      max: getRuleMaxLength(Length.MAX)
    },
    password: {
      required: getRuleRequired(),
      min: getRuleMinLength(Length.PASSWORD)
    }
  }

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
    hasError,
    clearForm
  }
}
