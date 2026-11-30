import type { AuthorizationForm } from '~/types/form.d'

export function getFormInitialValue(): AuthorizationForm {
  return {
    firstName: '',
    lastName: '',
    password: '',
    email: ''
  }
}