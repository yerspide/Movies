import { isFetchResponseError } from '~/utils/error'
import { useSharedLoadingStore } from '~/store/shared/loading'
import { useSharedNotification } from '~/composables/shared/notification'

interface RequestParams {
  throwError?: boolean
  successMessage?: string
  errorMessage?: string
}

export function useSharedRequest() {
  const { showErrorCodeNotification, showErrorNotification, showSuccessNotification } = useSharedNotification()
  const sharedLoadingStore = useSharedLoadingStore()
  const { showLoader, hideLoader } = sharedLoadingStore

  async function onRequest<T>(
    callback: () => Promise<T>,
    { throwError = false, successMessage, errorMessage }: RequestParams = {}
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
          title: 'Произошла ошибка',
          text: errorMessage ?? 'Повторите попытку позднее'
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
