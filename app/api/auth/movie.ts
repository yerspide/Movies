export function setFavoriteMoviesByIdsApi(ids: number[]) {
  return $fetch('/api/auth/favorite-movies', { body: { ids }, method: 'POST' })
}
