import { email, helpers, maxLength, minLength, required, requiredIf } from '@vuelidate/validators'
import type { ErrorObject } from '@vuelidate/core'

export function getRuleRequired({
    message = 'Поле обязательно для заполнения',
    condition
  }: { message?: string, condition?: Ref<boolean> } = {}
) {
  const validator = condition ? requiredIf(condition) : required

  return helpers.withMessage(message, validator)
}

export function getRuleMinLength(min: number) {
  const message = `Минимальное количество символов - ${min}`

  return helpers.withMessage(message, minLength(min))
}

export function getRuleMaxLength(max: number) {
  const message = `Максимальное количество символов - ${max}`

  return helpers.withMessage(message, maxLength(max))
}

export function getRuleEmail(message = 'Введите корректный email') {
  return helpers.withMessage(message, email)
}

export function getFirstErrorMessageFromField<T>(field: T & { $errors: ErrorObject[] }) {
  return toValue(field.$errors?.[0]?.$message || '')
}
