import { YEAR_REGEXP } from '#shared/constants/regexp'
import { DEFAULT_REQUEST_QUERY } from '~/constants/poiskkino'
import type { MovieType, RequestQuery } from '~/types/poiskkino'
import { SortField } from '~/types/poiskkino'

export function usePoiskkinoSharedQuery({ movieType }: { movieType: MovieType }) {
  const genre = ref('')
  const year = ref('')
  const rating = ref('')

  const type = ref<MovieType>(movieType)
  const sort = ref<SortField>(SortField.RATING_KINOPOISK)

  const requestQuery = computed<RequestQuery>(() => {
    const query: RequestQuery = {
      ...DEFAULT_REQUEST_QUERY,
      sortField: [sort.value],
    }

    if (genre.value) {
      query['genres.name'] = [genre.value]
    }

    if (YEAR_REGEXP.test(year.value)) {
      query.year = [year.value]
    }

    if (rating.value) {
      query[SortField.RATING_KINOPOISK] = [`${rating.value}-10`]
    }

    if (type.value) {
      query.type = [type.value]
    }

    return query
  })

  function reset() {
    genre.value = ''
    year.value = ''
    type.value = movieType
    sort.value = SortField.RATING_KINOPOISK
  }

  return {
    genre,
    year,
    type,
    sort,
    rating,
    requestQuery,
    reset
  }
}
