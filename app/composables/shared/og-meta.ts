import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, SHORT_TITLE } from '~/constants/app'

export function useOgMeta({ title, description }: { title?: string, description?: string } = {}) {
  const { public: { baseUrl } } = useRuntimeConfig()

  const route = useRoute()

  useSeoMeta({
    ogSiteName: SHORT_TITLE,
    ogTitle: title ?? DEFAULT_TITLE,
    ogDescription: description ?? DEFAULT_DESCRIPTION,
    ogLocale: 'ru_RU',
    ogUrl: `${baseUrl}/${route.fullPath}`,
    ogImage: `${baseUrl}/images/meta-image.png`,
    ogType: 'website',
    ogImageWidth: 600,
    ogImageHeight: 300,
    ogImageAlt: 'Movies — находим фильмы и сериалы для вашего следующего вечера'
  })
}
