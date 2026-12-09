import type { Profile } from '#shared/types/user'
import { getAuthProfileByUidApi } from '~/api/auth/user'

export function useAuthStoreUserProfile() {
  const loading = ref(false)
  const profile = ref<Profile | null>(null)

  async function fetchProfileByUid(uid: string) {
    try {
      loading.value = true

      const data = await getAuthProfileByUidApi({ uid })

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
    loading,
    profile,
    fetchProfileByUid,
    $reset
  }
}

