export function useSharedPageIndexing(content: string) {
  useHead({
    meta: [
      { name: 'robots', content }
    ]
  })
}