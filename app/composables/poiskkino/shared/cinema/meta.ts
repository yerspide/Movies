import type { MovieDto } from "~/types/poiskkino"
import { usePoiskkinoSharedCinemaGetters } from '~/composables/poiskkino/shared/cinema/getters'
import { SHORT_TITLE } from "~/constants/app"

export function usePoiskKionSharedCinemaMeta(movie: ComputedRef<MovieDto>) {
  const { public: { baseUrl } } = useRuntimeConfig()
  const route = useRoute()

  const {
    movieName,
    movieDescription,
    posterUrl,
  } = usePoiskkinoSharedCinemaGetters(movie)

  const year = computed(() => movie.value?.year ? ` (${movie.value.year})` : '')
  const title = computed(() => `${movieName.value}${year.value} — описание и рейтинги`)

  // Динамическая подгрузка инфы о постере если он есть
  const imageMeta = computed(() => posterUrl.value
    ? {
        ogImage: posterUrl.value,
        ogImageAlt: `Постер фильма «${movieName.value}»${year}`
      }
    : {}
  )

  useSeoMeta({
    ogTitle: title,
    ogDescription: movieDescription,
    ogLocale: 'ru_RU',
    ogUrl: `${baseUrl}/${route.fullPath}`,
    ogSiteName: SHORT_TITLE,
    ogType: 'video.movie',
    ...imageMeta.value
  })

  useHead({
    title,
    meta: [
      {
        name: 'description',
        content: movieDescription
      }
    ]
  })
}
