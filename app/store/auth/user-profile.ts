import { defineStore, storeToRefs } from 'pinia'
import { useAuthStoreUserProfile } from '~/composables/auth/profile/store'
import { useAuthCurrentUserProfileStore } from '~/store/auth/current-user-profile'

export const useAuthUserProfileStore = defineStore('AuthUserProfile', () => {
  const authCurrentUserProfileStore = useAuthCurrentUserProfileStore()

  const { profile: profileOwner } = storeToRefs(authCurrentUserProfileStore)

  const { loading, profile, fetchProfileByUid: fetchByUid, $reset } = useAuthStoreUserProfile()

  function fetchProfileByUid(uid: string) {
    // Профиль текущего пользователя и любого пользователя по uid одинаковый
    // в случае если хотим получить текущего юзера берем из стора текущего юзера
    if (profileOwner.value?.uid === uid) {
      profile.value = profileOwner.value

      return
    }

    return fetchByUid(uid)
  }

  return {
    loading,
    profile,
    fetchProfileByUid,
    $reset
  }
})
