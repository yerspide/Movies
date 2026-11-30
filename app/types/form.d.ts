export interface AuthorizationForm {
  firstName: string
  lastName: string
  password: string
  email: string
}

export type AuthMode = 'auth' | 'reg'