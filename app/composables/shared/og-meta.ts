import { DEFAULT_TITLE, DEFAULT_DESCRIPTION } from '~/constants/app'

export function useOgMeta({ title, description }: { title?: string, description?: string } = {}) {
  useSeoMeta({
    ogTitle: title ?? DEFAULT_TITLE,
    ogDescription: description ?? DEFAULT_DESCRIPTION,
    ogLocale: 'ru_RU',
    ogType: 'website',
    ogImage: '/image/meta-image.png',
    ogImageWidth: 300,
    ogImageHeight: 80,
    ogImageAlt: "Все о фильмах - логотип",
  })
}
