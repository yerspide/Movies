import type { components, operations } from '#shared/types/poiskkino'

export type RequestQuery = NonNullable<operations['MovieController_findManyByQueryV1_5']['parameters']['query']>

export type MovieDto = components['schemas']['MovieDtoV1_4']
export type MoviesDto = components['schemas']['MovieCursorDocsResponseDtoV1_5']
export type MovieSearchDto = components['schemas']['SearchMovieDtoV1_4']
export type MovieGenresDto = components['schemas']['DictionaryItemDto']

export enum SortField {
  RATING_KINOPOISK = 'rating.kp',
  YEAR = 'year',
  VOTES_KINOPOISK = 'votes.kp'
}

export enum MovieType {
  MOVIE = 'movie',
  SERIES = 'tv-series',
  CARTOON = 'cartoon',
  ANIMATED_SERIES='animated-series',
  ANIME = 'anime'
}
