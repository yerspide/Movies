import { defineStore, storeToRefs } from 'pinia'
import { useAuthProfileStore } from '~/composables/auth/profile/store'
import { useAuthCurrentUserProfileStore } from '~/store/auth/current-user-profile'
import { cloneObject } from '~/utils'

export const useAuthUserProfileStore = defineStore('AuthUserProfile', () => {
  const authCurrentUserProfileStore = useAuthCurrentUserProfileStore()

  const { profile: profileOwner } = storeToRefs(authCurrentUserProfileStore)

  const { loading, profile, fetchProfileByUid: fetchByUid, $reset } = useAuthProfileStore()

  function syncProfileWithCurrent() {
    profile.value = cloneObject(profileOwner.value)
  }

  function fetchProfileByUid(uid: string) {
    // Профиль текущего пользователя и любого пользователя по uid одинаковый
    // в случае если хотим получить текущего юзера берем из стора текущего юзера
    if (profileOwner.value?.uid === uid) {
      syncProfileWithCurrent()

      return
    }

    return fetchByUid(uid)
  }

  return {
    loading,
    profile,
    fetchProfileByUid,
    syncProfileWithCurrent,
    $reset
  }
})
