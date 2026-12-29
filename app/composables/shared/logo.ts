import { useSharedDateRange } from '~/composables/shared/date/range'

export function useSharedLogo() {
  const { isNewYearRange } = useSharedDateRange()

  const logoName = isNewYearRange.value ? 'logo-new-year.svg' : 'logo.svg'
  const logoPath = `/icons/${logoName}`

  function setFavicon() {
    useHead({
      link: [
        {
          rel: 'icon',
          type: 'image/svg+xml',
          href: logoPath
        }
      ]
    })
  }

  return {
    logoPath,
    setFavicon
  }
}
