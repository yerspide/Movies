import type { AuthorizationForm } from '~/types/form.d'
import { getRuleEmail, getRuleMaxLength, getRuleMinLength, getRuleRequired } from '~/utils/validate'

export function useAuthFormRules({ condition }: { condition?: Ref<boolean> } = {}) {
  const formRules: Record<keyof AuthorizationForm, unknown> = {
    firstName: {
      required: getRuleRequired({ condition }),
      min: getRuleMinLength(Length.TEXT),
      max: getRuleMaxLength(Length.MAX)
    },
    lastName: {
      required: getRuleRequired({ condition }),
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

  return {
    formRules
  }
}
