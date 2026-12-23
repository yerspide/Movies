import type { RequestQuery } from "~/types/poiskkino"

export const MOVIES_PAGE_SIZE = 24
export const MOVIE_CARD_GENRES_MAX = 2
export const MOVIE_SEARCH_YEAR_MIN = 1895

/**
 * Общий поиск по всем фильтрам
 */
export const TRIGGER_FILTERS_REQUEST_BY_DELAY = 300

/**
 * Поиск по инпуту - увеличенная задержка
 */
export const TRIGGER_SEARCH_REQUEST_BY_DELAY = 1000

export const DEFAULT_REQUEST_QUERY: RequestQuery = {
  selectFields: [
    'id',
    'name',
    'alternativeName',
    'year',
    'rating',
    'poster',
    'genres',
    'movieLength',
    'type'
  ],
  notNullFields: ['id', 'name'],
  limit: MOVIES_PAGE_SIZE,
  sortType: ['-1']
}

export const MOVIE_ACTOR_TYPES = ['actor', 'actress']

/**
 * Разрешаем сохранять фильмы в подборки до 20
 */
export const LIMIT_MAX_FAVORED_MOVIES = 20
