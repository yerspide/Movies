export function getMovies() {
  return useNuxtApp().$kinoFetch.GET('/v1.5/movie', {
    params: {
      query: {
        'ageRating': ['5']
      }
    }
  })
}
