import type { MovieDto } from '~/types/poiskkino'
import { MOVIES_PATH_SOURCES } from '~/constants/movie-sources'
import { MOVIE_ACTOR_TYPES } from '~/constants/poiskkino'
import type { MovieRatingItem } from '~/types/movie'

export function getMovieName({ name, alternativeName }: { name?: string | null; alternativeName?: string | null }) {
  return name || alternativeName || 'Без имени'
}

export function getMovieRatingShorten(number: number) {
  return number.toFixed(1)
}

export function getMoviePoster(poster?: { url?: string | null; previewUrl?: string | null }) {
  return poster?.url || poster?.previewUrl || ''
}

export function getMovieDescription(
  movieName: string,
  info?: { description?: string | null; shortDescription?: string | null } | null
) {
  return info?.description || info?.shortDescription || `Фильм "${movieName}": описание, рейтинги и актерский состав.`
}

export function getMovieActors(persons?: MovieDto['persons']) {
  const list = persons || ([] as MovieDto['persons'])

  return list?.filter(({ enProfession }) => MOVIE_ACTOR_TYPES.includes(enProfession ?? ''))
}

export function getMovieGenres(genresList?: MovieDto['genres']) {
  const list = genresList ?? ([] as MovieDto['genres'])

  return list?.filter(({ name }) => name)
}

export function getMovieRating(movie?: { rating?: MovieDto['rating']; votes?: MovieDto['votes'] } | null): MovieRatingItem[] {

  return [
    {
      id: 0,
      label: MOVIES_PATH_SOURCES.kinopoisk.name,
      rating: movie?.rating?.kp,
      votes: movie?.votes?.kp
    },
    {
      id: 1,
      label: MOVIES_PATH_SOURCES.IMDb.name,
      rating: movie?.rating?.imdb,
      votes: movie?.votes?.imdb
    },
    {
      id: 2,
      label: MOVIES_PATH_SOURCES.TMDb.name,
      rating: movie?.rating?.tmdb,
      votes: movie?.votes?.tmdb
    },
    {
      id: 3,
      label: 'Критики',
      rating: movie?.rating?.filmCritics,
      votes: movie?.votes?.filmCritics
    },
    {
      id: 4,
      label: 'Ожидание',
      rating: movie?.rating?.await,
      votes: movie?.votes?.await
    }
  ].filter(({ rating }) => !!rating && rating > 0)
}

export function getFormattedVotes(votes?: number | string | null) {
  if (typeof votes !== 'number') {
    return ''
  }


  return new Intl.NumberFormat('ru-RU').format(votes)
}

export function getMovieAgeRating(movie?: MovieDto | null) {
  return movie?.ageRating ? `${movie.ageRating}+` : movie?.ratingMpaa?.toUpperCase()
}
