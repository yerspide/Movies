import type { MovieSearchResultsDto } from '~/types/poiskkino'
import { MovieType, SortField } from '~/types/poiskkino'
import type { SelectItem } from '~/types/select'

export const MOVIE_TYPES_FILTER: SelectItem<MovieType>[] = [
  {
    text: 'Фильм',
    value: MovieType.MOVIE
  },
  {
    text: 'Сериал',
    value: MovieType.SERIES
  },
  {
    text: "Мультфильм",
    value: MovieType.CARTOON
  },
  {
    text: "Мультсериал",
    value: MovieType.ANIMATED_SERIES
  },
  {
    text: "Аниме",
    value: MovieType.ANIME
  }
]

export const MOVIE_RATING_FILTER: SelectItem<string>[] = [
  {
    text: 'Любой рейтинг',
    value: ''
  },
  {
    text: '4 и выше',
    value: '4'
  },
  {
    text: '5 и выше',
    value: '5'
  },
  {
    text: '6 и выше',
    value: '6'
  },
  {
    text: '7 и выше',
    value: '7'
  },
  {
    text: '8 и выше',
    value: '8'
  },
  {
    text: '9 и выше',
    value: '9'
  }
]

export const SORT_BY_FILTER: SelectItem<SortField>[] = [
  {
    text: 'По рейтингу',
    value: SortField.RATING_KINOPOISK
  },
  {
    text: 'По новизне',
    value: SortField.YEAR
  },
  {
    text: 'По популярности',
    value: SortField.VOTES_KINOPOISK
  }
]

export const SEARCH_CINEMA_EMPTY_RESULT: MovieSearchResultsDto = {
  docs: [],
  total: 0,
  limit: 20,
  page: 1,
  pages: 1
}
