import { MOVIES_PAGE_SIZE } from '~/constants/poiskkino'
import type { RequestQuery } from "~/types/poiskkino"

export function getMoviesListPageableApi(query: RequestQuery) {
  return useNuxtApp().$kinoFetch.GET('/v1.5/movie', {
    params: { query }
  })
}

export function getMovieByIdApi(id: number) {
  return useNuxtApp().$kinoFetch.GET('/v1.5/movie/{id}', {
    params: {
      path: { id }
    }
  })
}

export function getGenresApi() {
  return useNuxtApp().$kinoFetch.GET('/v1.5/dictionary/{type}', {
    params: {
      path: { type: 'genres' }
    }
  })
}

export function searchMoviesByNameApi(query: string, page = 1, limit = MOVIES_PAGE_SIZE) {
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

export function getMoviesByIdApi(ids: number[]) {
  return useNuxtApp().$kinoFetch.GET('/v1.5/movie', {
    params: {
      query: {
        id: ids.map(String)
      }
    }
  })
}
