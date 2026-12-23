import { IMAGE_ALLOWED_TYPES } from '#shared/constants/image'
import { Numbers } from '#shared/types/enum'
import { authUploadImageApi } from "~/api/auth/image"
import { useSharedNotification } from "~/composables/shared/notification"
import { PictureValidateErrors } from '~/types/errors'
import type { ImageFormData, ImageSource } from '~/types/image'
import { getFormData } from "~/utils/form-data"
import { getBytesToMegabytes } from "~/utils/size"
import { validate as validateImage } from "~/utils/validate/image"

export function useSharedImage() {
  const { showErrorNotification } = useSharedNotification()

  const imageMaxSizeMb = getBytesToMegabytes(Numbers.IMAGE_SIZE)

  const imageSrc = ref<ImageSource>()

  const isImageLoaded = ref(false)
  const isImageError = ref(false)

  function validateImageFileWithNotification(file: File) {
    const validate = validateImage(file)
    if (validate.value || !validate.errors.length) {
      return true
    }

    const title = 'Не удалось загрузить файл'

    if (validate.errors.includes(PictureValidateErrors.INVALID_SIZE)) {
      showErrorNotification({
        title,
        text: `Превышен размер файла, максимальный предел - ${imageMaxSizeMb}МБ`
      })
    }

    if (validate.errors.includes(PictureValidateErrors.INVALID_EXTENSION)) {
      const allowedExtencions = IMAGE_ALLOWED_TYPES.map(
        item => item.split('/').at(-1) // image/jpg -> jpg
      ).join(', ')

      showErrorNotification({
        title,
        text: `Выбранный файл не поддерживается, доступные расширения: ${allowedExtencions}`
      })
    }
  }

  function loadImageFromFile(file: File) {
    resetImageState()

    const reader = new FileReader()
    reader.readAsDataURL(file)

    reader.onload = () => {
      onImageLoaded()

      imageSrc.value = reader.result || undefined
    }

    reader.onerror = onImageLoadedError
  }

  function uploadImage(data: ImageFormData) {
    const formData = getFormData(data)

    return authUploadImageApi(formData)
  }

  function onImageLoaded() {
    isImageLoaded.value = true
    isImageError.value = false
  }

  function onImageLoadedError() {
    isImageLoaded.value = false
    isImageError.value = true
  }

  function resetImageState() {
    imageSrc.value = ''

    isImageLoaded.value = false
    isImageError.value = false
  }

  return {
    isImageError,
    isImageLoaded,
    imageSrc,
    onImageLoadedError,
    onImageLoaded,
    loadImageFromFile,
    resetImageState,
    uploadImage,
    validateImageFileWithNotification
  }
}
