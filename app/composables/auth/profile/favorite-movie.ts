import { storeToRefs } from 'pinia'
import { useAuthUser } from '~/composables/auth/user'
import { useAuthCurrentUserProfileStore } from '~/store/auth/current-user-profile'
import { useAuthFavoriteMoviesStore } from '~/store/auth/favorite-movies'

export function useAuthProfileFavoriteMovie() {
  const { isLoggedIn } = useAuthUser()

  const authFavoriteMoviesStore = useAuthFavoriteMoviesStore()
  const { removeLocallyFavoriteMovieById } = authFavoriteMoviesStore

  const authCurrentUserProfileStore = useAuthCurrentUserProfileStore()
  const { profile } = storeToRefs(authCurrentUserProfileStore)
  const { toggleFavoriteMovieById } = useAuthCurrentUserProfileStore()

  const canSave = computed(() => isLoggedIn.value)

  const favoredMoviesIds = computed(() => profile.value?.favoriteMovieIds ?? [] as number[])

  function toggleFavorite(id: number) {
    // Дополнительная защита на случай попытки из не авторизованного аккаунта
    if (!canSave.value) {
      return
    }

    // Колбеком передаем удаление локально фильма на странице профиля чтобы данные не перезапрашивать
    toggleFavoriteMovieById(id, () => removeLocallyFavoriteMovieById(id))
  }

  return {
    canSave,
    favoredMoviesIds,
    toggleFavorite
  }
}
