import { defineStore } from "pinia"
import { getGenresApi } from '~/api/poiskkino'
import type { MovieGenresDto } from "~/types/poiskkino"

export const usePoiskKinoSharedGenresStore = defineStore('PoiskKinoSharedGenres', () => {
  const genresList = ref<MovieGenresDto[]>([])
  const isLoadingError = ref(false)
  const isLoading = ref(false)


  async function getMovieGenres() {
    if (genresList.value.length) {
      return genresList.value
    }

    try {
      isLoading.value = true
      isLoadingError.value = false

      const request = await getGenresApi()

      genresList.value = request.data?.items ?? []

      return request
    } catch (error) {
      isLoadingError.value = true

      throw error
    } finally {
      isLoading.value = false
    }
  }

  function $reset() {
    genresList.value = []
    isLoadingError.value = false
    isLoading.value = false
  }

  return {
    genresList,
    isLoading,
    isLoadingError,
    getMovieGenres,
    $reset
  }
})
