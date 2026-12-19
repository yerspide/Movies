import type { RequestQuery } from "~/types/poiskkino"
import { MOVIES_PAGE_SIZE } from '~/constants/poiskkino'

export function getMoviesListPageable(query: RequestQuery) {
  return useNuxtApp().$kinoFetch.GET('/v1.5/movie', {
    params: { query }
  })
}

export function getMovieById(id: number) {
  return useNuxtApp().$kinoFetch.GET('/v1.5/movie/{id}', {
    params: {
      path: { id }
    }
  })
}

export function getGenres() {
  return useNuxtApp().$kinoFetch.GET('/v1.5/dictionary/{type}', {
    params: {
      path: { type: 'genres' }
    }
  })
}

export function searchMoviesByName(query: string, page = 1, limit = MOVIES_PAGE_SIZE) {
  return useNuxtApp().$kinoFetch.GET('/v1.5/movie/search', {
    params: {
      query: {
        query,
        page,
        limit
      }
    }
  })
}
