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
    isLoading.value = false
  }

  return {
    isLoading,
    showLoader,
    hideLoader,
    $reset
  }
})
