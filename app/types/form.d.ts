import type { UserSignInfo } from '~~/shared/types/user'

export interface AuthorizationForm extends UserSignInfo {
  firstName: string
  lastName: string
}

export type RuleKey = 'firstName' | 'lastName' | 'email' | 'password' | 'about'

export type AuthMode = 'auth' | 'reg'
