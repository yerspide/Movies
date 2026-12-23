import type { ProfileUpdateOptions } from '#shared/types/user'
import { defineStore } from "pinia"
import { setFavoriteMoviesByIdsApi } from '~/api/auth/movie'
import { updateAuthProfileApi } from '~/api/auth/user'
import { useAuthProfileStore } from '~/composables/auth/profile/store'
import { useAuthUser } from "~/composables/auth/user"
import { useSharedImage } from '~/composables/shared/image'
import { useSharedRequest } from '~/composables/shared/request'
import { cloneObject } from '~/utils'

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
    onRequest(
      async () => {
        let avatarUrl = body.avatarUrl

        if (avatarFile) {
          const { url } = await uploadAvatar(avatarFile)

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
      },
      { successMessage: 'Вы успешно обновили данные своего профиля!' }
    )
  }

  /**
   * Полная перезапись переданных айдишников в поле profile.favoriteMovieIds
   * @param callback - возможное действие которое необходимо выполнить после успешного запроса
   * обычно локальное изменение состояния без перезапроса
   */
  function setFavoredMoviesByIds(
    ids: number[],
    { successMessage, callback }: { successMessage: string; callback?: () => void }
  ) {
    onRequest(
      async () => {
        await setFavoriteMoviesByIdsApi(ids)

        // Не перезапрашиваем данные, применяем новые изменения сразу
        profile.value!.favoriteMovieIds = ids

        callback?.()
      },
      { successMessage }
    )
  }

  /**
   * Проверяет наличие favoriteMovieIds текущего профиля.
   * Если есть id внутри favoriteMovieIds - удаляет его, иначе добавляет в начало
   *
   */
  function toggleFavoriteMovieById(id: number, onRemoved?: () => void) {
    if (!profile.value?.favoriteMovieIds) {
      return
    }

    let currentList = cloneObject(profile.value.favoriteMovieIds)
    let successMessage

    if (currentList.includes(id)) {
      currentList = currentList.filter(element => element !== id)
      successMessage = 'Вы успешно удалили фильм из подборки'
    } else {
      currentList.unshift(id)
      successMessage = 'Вы успешно добавили фильм в подборку'
    }

    setFavoredMoviesByIds(currentList, {
      successMessage,
      callback: onRemoved && !currentList.includes(id) ? onRemoved : undefined
    })
  }

  function removeFavoredMovieById(id: number, callback?: () => void) {
    if (!profile.value?.favoriteMovieIds) {
      return
    }

    const currentListWithoutId = profile.value.favoriteMovieIds.filter(element => element !== id)
    const successMessage = 'Вы успешно удалили фильм из подборки'

    setFavoredMoviesByIds(currentListWithoutId, { successMessage, callback })
  }

  return {
    currentUserUid,
    loading,
    profile,
    toggleFavoriteMovieById,
    updateProfile,
    fetchProfile,
    removeFavoredMovieById,
    $reset
  }
})
