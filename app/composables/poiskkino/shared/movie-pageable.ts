import { getMoviesListPageableApi } from '~/api/poiskkino'
import type { MoviesDto } from '~/types/poiskkino'

export function usePoiskKinoMoviePageable(
  { data, requestQuery }: { data: Ref<MoviesDto | undefined>, requestQuery: ComputedRef<RequestQuery> }
) {
  const movies = ref(data.value?.docs ?? [])
  const nextCursor = ref(data.value?.next)
  const hasNextPage = ref(!!data.value?.hasNext)

  const isLoadingMore = ref(false)
  const loadingMoreErrorMessage = ref('')

  const movieCards = computed(() =>
    movies.value.filter((movie): movie is MovieDto & { id: number } => typeof movie.id === 'number')
  )

  watch(
    data,
    response => {
      // В случае обновления данных поддерживаем актуальные значения
      movies.value = response?.docs ?? []
      nextCursor.value = response?.next
      hasNextPage.value = !!response?.hasNext
      loadingMoreErrorMessage.value = ''
    },
    { immediate: true }
  )

  function setErrorStatus() {
    loadingMoreErrorMessage.value = 'Не удалось загрузить фильмы. Попробуйте ещё раз.'
  }

  async function loadNext() {
    if (!nextCursor.value || isLoadingMore.value) {
      return
    }

    isLoadingMore.value = true
    loadingMoreErrorMessage.value = ''

    try {
      const queryAtRequest = requestQuery.value
      const querySignature = JSON.stringify(queryAtRequest)
      const response = await getMoviesListPageableApi({
        ...queryAtRequest,
        next: nextCursor.value
      })

      // Если данные изменились на время получение информации игнорируем их
      if (querySignature !== JSON.stringify(requestQuery.value)) {
        return
      }

      if (!response.data) {
        return setErrorStatus()
      }

      movies.value.push(...response.data.docs)
      nextCursor.value = response.data.next ?? null
      hasNextPage.value = response.data.hasNext
    } catch {
      setErrorStatus()
    } finally {
      isLoadingMore.value = false
    }
  }

  return {
    hasNextPage,
    movieCards,
    isLoadingMore,
    loadingMoreErrorMessage,
    loadNext
  }
}
