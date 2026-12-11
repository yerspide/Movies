import type { ProfileUpdateOptions } from '#shared/types/user'
import { defineStore } from "pinia"
import { updateAuthProfileApi } from '~/api/auth/user'
import { useAuthProfileStore } from '~/composables/auth/profile/store'
import { useAuthUser } from "~/composables/auth/user"
import { useSharedRequest } from '~/composables/shared/request'
import { useSharedImage } from '~/composables/shared/image'

export const useAuthCurrentUserProfileStore = defineStore('AuthCurrentUserProfile', () => {
  const { userBaseInfo } = useAuthUser()
  const currentUserUid = computed(() => userBaseInfo.value?.uid)

  const { onRequest } = useSharedRequest()

  const { loading, profile, fetchProfileByUid, $reset } = useAuthProfileStore()

  const { uploadImage } = useSharedImage()

  function fetchProfile() {
    if (!currentUserUid.value) {
      throw createError({ status: 404, message: 'Текущий пользователь не существует' })
    }

    return fetchProfileByUid(currentUserUid.value)
  }

  function uploadAvatar(file: File) {
    const path = getUserUploadAvatarPath(userBaseInfo.value!.uid, file.name)

    return uploadImage({ path, file, oldUrl: profile.value?.avatarUrl })
  }

  function updateProfile(body: ProfileUpdateOptions, avatarFile?: File) {
    if (!profile.value) {
      return
    }
    onRequest(async () => {
      let avatarUrl = body.avatarUrl

      if (avatarFile) {
        const { url } = await uploadAvatar(avatarFile)

        console.log(url)
        avatarUrl = url || body.avatarUrl
      }

      await updateAuthProfileApi({ ...body, avatarUrl })

      // Не перезапрашиваем данные, применяем новые изменения сразу
      profile.value = {
        ...body,
        avatarUrl,
        email: profile.value!.email,
        created_at: profile.value!.created_at,
        uid: profile.value!.uid
      }
    }, { successMessage: 'Вы успешно обновили данные своего профиля!' })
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
