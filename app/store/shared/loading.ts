import { defineStore } from 'pinia'

export const useSharedLoadingStore = defineStore('SharedLoadingStore', () => {
  const isLoading = ref(false)

  function showLoader() {
    isLoading.value = true
  }

  function hideLoader() {
    isLoading.value = false
  }

  function $reset() {
    hideLoader()
  }

  return {
    isLoading,
    showLoader,
    hideLoader,
    $reset
  }
})
