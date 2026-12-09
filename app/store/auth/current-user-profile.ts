import type { ProfileUpdateOptions } from '#shared/types/user'
import { defineStore } from "pinia"
import { updateAuthProfileApi } from '~/api/auth/user'
import { useAuthStoreUserProfile } from '~/composables/auth/profile/store'
import { useAuthUser } from "~/composables/auth/user"
import { useSharedRequest } from '~/composables/shared/request'

export const useAuthCurrentUserProfileStore = defineStore('AuthCurrentUserProfile', () => {
  const { userBaseInfo } = useAuthUser()
  const currentUserUid = computed(() => userBaseInfo.value?.uid)

  const { onRequest } = useSharedRequest()

  const { loading, profile, fetchProfileByUid, $reset } = useAuthStoreUserProfile()

  function fetchProfile() {
    if (!currentUserUid.value) {
      throw createError({ status: 404, message: 'Текущий пользователь не существует' })
    }

    return fetchProfileByUid(currentUserUid.value)
  }

  function updateProfile(body: ProfileUpdateOptions) {
    if (!profile.value) {
      return
    }

    onRequest(async () => {
      await updateAuthProfileApi(body)

      // Не перезапрашиваем данные, применяем новые изменения сразу
      profile.value = {
        ...body,
        email: profile.value!.email,
        created_at: profile.value!.created_at,
        uid: profile.value!.uid
      }
    })
  }

  return {
    currentUserUid,
    loading,
    profile,
    updateProfile,
    fetchProfile,
    $reset
  }
})
