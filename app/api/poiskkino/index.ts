import type { RequestQuery } from "~/types/poiskkino"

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
