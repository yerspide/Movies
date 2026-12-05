import { defineStore } from "pinia"
import type { Profile } from '#shared/types/user'
import { getProfileByUid } from '~/api/auth/user'
import { useAuthUser } from "~/composables/auth/user"

export const useAuthCurrentUserProfileStore = defineStore('AuthCurrentUserProfile', () => {
  const { userBaseInfo } = useAuthUser()

  const currentUserUid = userBaseInfo.value?.uid

  const loading = ref(false)
  const profile = ref<Profile | null>(null)

  async function fetchProfile() {
    if (!currentUserUid) {
      throw createError({ status: 404, message: 'Текущий пользователь не существует' })
    }

    try {
      loading.value = true

      const data = await getProfileByUid({ uid: currentUserUid })
      console.log(data)
      profile.value = data
    } finally {
      loading.value = false
    }
  }

  function $reset() {
    loading.value = false
    profile.value = null
  }

  return {
    currentUserUid,
    loading,
    profile,
    fetchProfile,
    $reset
  }
})
