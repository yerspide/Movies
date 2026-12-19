import { TRIGGER_SEARCH_REQUEST_BY_DELAY } from '~/constants/poiskkino'
import { refDebounced } from '@vueuse/core'

export function usePoiskKinoSharedFilterQuerySearch() {
  const route = useRoute()

  const routeQuerySearchStr = computed(() => {
    const searchStr = route.query.searchStr

    // Избавляемся от возможных подводных камней когда в значении не строка
    if (typeof searchStr === 'string') {
      return searchStr
    }

    return ''
  })

  const searchStr = ref(routeQuerySearchStr.value.trim())
  const searchStrDebounced = refDebounced(searchStr, TRIGGER_SEARCH_REQUEST_BY_DELAY)

  watch(searchStrDebounced, async newValue => {
    await navigateTo(
      {
        path: route.path,
        query: newValue ? { searchStr: newValue } : {}
      },
      { replace: true }
    )
  })

  // В случае если обновится квери синхронизируем его с моделью searchStr
  watch(routeQuerySearchStr, newValue => {
    if (searchStr.value !== newValue) {
      searchStr.value = newValue
    }
  })

  return {
    searchStr,
    searchStrDebounced,
    routeQuerySearchStr
  }
}
