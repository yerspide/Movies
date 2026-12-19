import type { MovieDto } from '~/types/poiskkino'

export function getMovieName(
  { name, alternativeName }: { name?: string | null, alternativeName?: string | null }
) {
  return name || alternativeName || 'Без имени'
}

export function getMovieRatingShorten(number: number) {
  return number.toFixed(1)
}
