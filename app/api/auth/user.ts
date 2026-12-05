import type { UserMainInfo, ProfileRequestUid } from '#shared/types/user'
import type { FetchOptions } from 'ofetch'

export function authUserSignUpApi(body: UserBaseInfo) {
  return $fetch('/api/auth/sign-up', { method: 'POST', body })
}

export function getAuthMeApi(headers: FetchOptions['headers']) {
  return $fetch<{ user: UserMainInfo | null }>('/api/auth/me', { method: 'GET', headers })
}

export function getProfileByUid(query: ProfileRequestUid) {
  return $fetch('/api/auth/profile', { method: 'GET', query })
}
