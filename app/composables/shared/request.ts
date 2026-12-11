import { isFetchResponseError } from '~/utils/error'
import { useSharedLoadingStore } from '~/store/shared/loading'
import { useSharedNotification } from '~/composables/shared/notification'

export function useSharedRequest() {
  const { showErrorCodeNotification, showErrorNotification, showSuccessNotification } = useSharedNotification()
  const sharedLoadingStore = useSharedLoadingStore()
  const { showLoader, hideLoader } = sharedLoadingStore

  async function onRequest<T>(
    callback: () => Promise<T>,
    { throwError = false, successMessage }: { throwError?: boolean, successMessage?: string } = {}
  ) {
    try {
      showLoader()

      await callback()

      if (successMessage) {
        showSuccessNotification({
          title: 'Успешно!',
          text: successMessage
        })
      }
    } catch (error) {
      if (isFetchResponseError(error)) {
        showErrorCodeNotification(error.statusMessage)
      } else {
        showErrorNotification({
          title: 'Произошла неизвестная ошибка',
          text: 'Повторите попытку позднее'
        })
      }

      if (throwError) {
        throw error
      }
    } finally {
      hideLoader()
    }
  }

  return {
    onRequest
  }
}
