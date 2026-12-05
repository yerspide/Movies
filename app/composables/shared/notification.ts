import type { NotificationsOptions } from '@kyvg/vue3-notification'
import { notify } from '@kyvg/vue3-notification'
import { ERROR_MESSAGES } from '~/constants/error'
import type { ErrorStatusMessage } from '~/types/errors'

export function useSharedNotification() {
  function showNotification(options: NotificationsOptions) {
    return notify(options)
  }

  function showSuccessNotification(options: NotificationsOptions) {
    showNotification({ ...options, type: 'success' })
  }

  function showWarningNotification(options: NotificationsOptions) {
    showNotification({ ...options, type: 'warning' })
  }

  function showErrorNotification(options: NotificationsOptions) {
    showNotification({ ...options, type: 'error' })
  }

  function showErrorCodeNotification(statusCode?: ErrorStatusMessage) {
    const title = 'Произошла ошибка'

    const messageFromStatusCode = statusCode && ERROR_MESSAGES[statusCode]
    const text = messageFromStatusCode || 'Повторите попытку позднее'

    showErrorNotification({ title, text, })
  }

  return {
    showNotification,
    showSuccessNotification,
    showErrorNotification,
    showWarningNotification,
    showErrorCodeNotification
  }
}
