import type { MovieDto } from '~/types/poiskkino'

export function getMovieName({ name, alternativeName }: MovieDto) {
  return name || alternativeName || 'Без имени'
}

export function getMovieRatingShorten(number: number) {
  return number.toFixed(1)
}
