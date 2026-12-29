import { YEAR_REGEXP } from '#shared/constants/regexp'
import { DEFAULT_REQUEST_QUERY } from '~/constants/poiskkino'
import type { MovieType, RequestQuery } from '~/types/poiskkino'
import { SortField } from '~/types/poiskkino'
import { cloneObject, isObjectEqual } from '~/utils'

export function usePoiskkinoSharedQuery({ movieType }: { movieType: MovieType }) {
  const genre = ref('')
  const year = ref('')
  const rating = ref('')

  const type = ref<MovieType>(movieType)
  const sort = ref<SortField>(SortField.RATING_KINOPOISK)

  const query = computed<RequestQuery>(() => {
    const data: RequestQuery = {
      ...DEFAULT_REQUEST_QUERY,
      sortField: [sort.value],
    }

    if (genre.value) {
      data['genres.name'] = [genre.value]
    }

    if (YEAR_REGEXP.test(year.value)) {
      data.year = [year.value]
    }

    if (rating.value) {
      data[SortField.RATING_KINOPOISK] = [`${rating.value}-10`]
    }

    if (type.value) {
      data.type = [type.value]
    }

    return data
  })

  const queryForRequest = ref<RequestQuery>(cloneObject(query.value))

  function applyQueryForRequest() {
    queryForRequest.value = cloneObject(query.value)
  }

  const hasChanges = computed(() => !isObjectEqual(query.value, queryForRequest.value))

  function reset() {
    genre.value = ''
    year.value = ''
    type.value = movieType
    sort.value = SortField.RATING_KINOPOISK

    queryForRequest.value = cloneObject(query.value)
  }

  return {
    genre,
    year,
    type,
    sort,
    rating,
    query,
    queryForRequest,
    hasChanges,
    applyQueryForRequest,
    reset
  }
}
