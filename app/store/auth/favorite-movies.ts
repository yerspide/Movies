import { defineStore } from "pinia"
import { getMoviesByIdApi } from "~/api/poiskkino"
import type { MovieDto } from "~/types/poiskkino"
import { isObjectEqual } from "~/utils"

export const useAuthFavoriteMoviesStore = defineStore('AuthFavoriteMovies', () => {
  const movies = ref<MovieDto[]>()
  const isLoading = ref(false)
  const isLoadingError = ref(false)

  const savedIds = ref<number[]>([])

  async function loadFavoriteMoviesByIds(ids: number[]) {
    // Разрешаем так же сохранение одинакового списка между пользователями
    // Только в случае если сохраненные фильмы между пользователями ОДИНАКОВЫЕ
    if (isObjectEqual(savedIds.value, ids)) {
      return movies.value
    }

    try {
      isLoading.value = true
      isLoadingError.value = false

      // Сохраняем состояние чтобы потом их сравнивать и в случае различия делать новый запрос
      savedIds.value = ids

      const request = await getMoviesByIdApi(ids)

      movies.value = request.data?.docs

      return request
    } catch (error) {
      isLoadingError.value = true

      throw error
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Удаляет выбранный фильм по указанному айди только в рамках локально доступных данных
   */
  function removeLocallyFavoriteMovieById(id: number) {
    savedIds.value = savedIds.value.filter(element => element !== id)
    movies.value = movies.value?.filter((movie) => movie.id !== id)
  }

  function $reset() {
    movies.value = []
    isLoading.value = false
    isLoadingError.value = false
    savedIds.value = []
  }

  return {
    movies,
    isLoading,
    isLoadingError,
    savedIds,
    loadFavoriteMoviesByIds,
    removeLocallyFavoriteMovieById,
    $reset
  }
})
