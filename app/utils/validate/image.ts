import { Numbers } from '#shared/types/enum'
import { IMAGE_ALLOWED_TYPES } from '#shared/constants/image'
import { PictureValidateErrors } from '~/types/errors'

export function validate(file: File) {
  const isValidSize = file.size < Numbers.IMAGE_SIZE
  const isValidExtencion = IMAGE_ALLOWED_TYPES.includes(file.type)

  const errors: PictureValidateErrors[] = []

  if (isValidSize && isValidExtencion) {
    return {
      value: true,
      errors
    }
  }

  if (!isValidExtencion) {
    errors.push(PictureValidateErrors.INVALID_EXTENSION)
  }

  if (!isValidSize) {
    errors.push(PictureValidateErrors.INVALID_SIZE)
  }

  return {
    value: false,
    errors
  }
}

