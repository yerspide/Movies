import type {
  ProfileRequestUid,
  ProfileSearchRequest,
  ProfileSearchResponse,
  UserMainInfo,
  ProfileUpdateOptions
} from '#shared/types/user'
import type { FetchOptions } from 'ofetch'

export function authUserSignUpApi(body: UserBaseInfo) {
  return $fetch('/api/auth/sign-up', { method: 'POST', body })
}

export function authUserSignInApi(body: UserSignInfo) {
  return $fetch('/api/auth/sign-in', { method: 'POST', body })
}

export function getAuthUserMeApi(headers: FetchOptions['headers']) {
  return $fetch<{ user: UserMainInfo | null }>('/api/auth/me', { method: 'GET', headers })
}

export function getAuthProfileByUidApi(query: ProfileRequestUid) {
  return $fetch('/api/auth/profile', { method: 'GET', query })
}

export function searchAuthProfilesApi(query: ProfileSearchRequest) {
  return $fetch<ProfileSearchResponse>('/api/auth/profiles/search', { method: 'GET', query })
}

export function updateAuthProfileApi(body: ProfileUpdateOptions) {
  return $fetch('/api/auth/update-profile', { method: 'POST', body })
}
