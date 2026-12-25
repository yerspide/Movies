import { watchDebounced } from '@vueuse/core'
import type { ProfileSearchResult } from '#shared/types/user'
import { searchAuthProfilesApi } from '~/api/auth/user'

const PROFILE_SEARCH_DEBOUNCE_MS = 300
const PROFILE_SEARCH_MIN_LENGTH = 2

export function useSharedHeaderPeopleSearch(searchStr: Ref<string>) {
  const profiles = ref<ProfileSearchResult[]>([])
  const page = ref(0)
  const hasMore = ref(false)
  const isLoading = ref(false)
  const isLoadingMore = ref(false)
  const hasError = ref(false)
  const isLoadingMoreError = ref(false)

  // Запросы для прежнего текста поиска не должны перезаписывать актуальные результаты.
  let requestId = 0

  async function fetchPage(query: string, pageNumber: number, currentRequestId: number) {
    if (pageNumber === 1) {
      isLoading.value = true
      hasError.value = false
    } else {
      isLoadingMore.value = true
      isLoadingMoreError.value = false
    }

    try {
      const response = await searchAuthProfilesApi({
        searchFullName: query,
        page: pageNumber
      })

      if (currentRequestId !== requestId) {
        return
      }

      if (pageNumber === 1) {
        profiles.value = response.profiles
      } else {
        profiles.value.push(...response.profiles)
      }

      page.value = pageNumber
      hasMore.value = response.hasMore
    } catch {
      if (currentRequestId !== requestId) {
        return
      }

      if (pageNumber === 1) {
        hasError.value = true
      } else {
        isLoadingMoreError.value = true
      }
    } finally {
      if (currentRequestId === requestId) {
        isLoading.value = false
        isLoadingMore.value = false
      }
    }
  }

  async function searchProfiles() {
    const query = searchStr.value.trim()

    if (query.length < PROFILE_SEARCH_MIN_LENGTH) {
      return
    }

    requestId += 1
    profiles.value = []
    page.value = 0
    hasMore.value = false
    isLoadingMoreError.value = true
    await fetchPage(query, 1, requestId)
  }

  async function loadMore() {
    if (
      isLoading.value
      || isLoadingMore.value
      || !hasMore.value
      || searchStr.value.trim().length < PROFILE_SEARCH_MIN_LENGTH
    ) {
      return
    }

    await fetchPage(searchStr.value.trim(), page.value + 1, requestId)
  }

  function resetResults() {
    // Инвалидируем незавершенный запрос при изменении поисковой строки.
    requestId += 1
    profiles.value = []
    page.value = 0
    hasMore.value = false
    isLoading.value = false
    isLoadingMore.value = false
    hasError.value = false
    isLoadingMoreError.value = true
  }

  watch(searchStr, resetResults)

  watchDebounced(searchStr, async (query) => {
    if (query.trim().length >= PROFILE_SEARCH_MIN_LENGTH) {
      await searchProfiles()
    }
  }, { debounce: PROFILE_SEARCH_DEBOUNCE_MS })

  return {
    profiles,
    hasMore,
    isLoading,
    isLoadingMore,
    hasError,
    isLoadingMoreError,
    loadMore
  }
}
