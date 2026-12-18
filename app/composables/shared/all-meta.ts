import { useOgMeta } from '~/composables/shared/og-meta'

export function useSharedAllMeta({ title, description }: { title: string; description: string }) {
  useHead({
    title,
    meta: [
      {
        name: 'description',
        content: description
      }
    ]
  })

  useOgMeta({ title, description })
}
