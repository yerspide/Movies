import type { DateTextOptions } from "~/types/date"
import type { MovieDto } from "~/types/poiskkino"
import { getRuDateFormatted } from "~/utils/date"
import {
  getMovieActors,
  getMovieAgeRating,
  getMovieDescription,
  getMovieGenres,
  getMovieName,
  getMoviePoster,
  getMovieRating
} from '~/utils/movie'

export function usePoiskkinoSharedCinemaGetters(movie: ComputedRef<MovieDto | null | undefined>) {
  const movieName = computed(() => getMovieName(movie.value ?? {}))
  const movieDescription = computed(() => getMovieDescription(movieName.value, movie.value))
  const posterUrl = computed(() => getMoviePoster(movie.value?.poster))
  const backdropUrl = computed(() => getMoviePoster(movie.value?.backdrop) ?? posterUrl.value)

  const actors = computed(() => getMovieActors(movie.value?.persons))

  const ratingList = computed(() => getMovieRating(movie.value))

  const facts = computed(() => (movie.value?.facts ?? []).filter(fact => fact.value.trim()))
  const genres = computed(() => getMovieGenres(movie.value?.genres))

  const ageRating = computed(() => getMovieAgeRating(movie.value))

  const countries = computed(() => {
    const countryNames = movie.value?.countries?.map(({ name }) => name) ?? []

    return unite(countryNames, ', ')
  })

  const isSeries = computed(() => movie.value?.isSeries)

  const worldPremierDataOptions = computed<DateTextOptions | null>(() => {
    const date = movie.value?.premiere?.world

    if (date) {
      return {
        attr: getDatetimeAttr(date),
        value: getRuDateFormatted(date)
      }
    }

    return null
  })

  return {
    movieName,
    movieDescription,
    posterUrl,
    backdropUrl,
    worldPremierDataOptions,
    actors,
    isSeries,
    ratingList,
    facts,
    genres,
    ageRating,
    countries
  }
}
