export function useSharedGoBack(fallback: MaybeRefOrGetter<string>) {
  const router = useRouter()

  const canGoBack = computed(() => !!router.options.history.state.back)

  function goBack() {
    if (canGoBack.value) {
      router.go(-1)
    } else {
      router.replace(toValue(fallback))
    }
  }

  return {
    canGoBack,
    goBack
  }
}
