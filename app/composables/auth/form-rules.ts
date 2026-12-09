import type { RuleKey } from '~/types/form.d'
import { getRuleEmail, getRuleMaxLength, getRuleMinLength, getRuleRequired } from '~/utils/validate/rules'

export function useAuthFormRules({ condition }: { condition?: Ref<boolean> } = {}) {
  const formAllRules: Record<RuleKey, unknown> = {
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
    },
    about: {
      min: getRuleMinLength(Length.TEXT),
      max: getRuleMaxLength(Length.TEXTAREA)
    }
  }

  function getRuleByKeys(keys: RuleKey[]) {
    return Object.fromEntries(
      Object.entries(formAllRules).filter(([key]) => keys.includes(key as RuleKey))
    )
  }

  return {
    formAllRules,
    getRuleByKeys
  }
}
