export function useCanonicalLink() {
  const { protocol, host, pathname } = useRequestURL()

  const href = `${protocol}//${host}${pathname}`

  useHead({
    link: [{ rel: 'canonical', href }]
  })
}