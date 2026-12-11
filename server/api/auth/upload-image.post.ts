import { IMAGE_ALLOWED_TYPES } from '#shared/constants/image'
import { serverSupabaseServiceRole } from '#supabase/server'
import { DB_KEYS } from '#shared/constants/db-keys'
import { getRelativeAvatarPathFromUrl } from '#shared/utils/image'

export default defineEventHandler(async (event) => {
  const formData = await readMultipartFormData(event)

  const file = formData?.find(({ name }) => name === 'file')

  function getStringDataFromFormData(name: string) {
    return formData?.find((data) => data.name === name)?.data.toString()
  }

  const filePath = getStringDataFromFormData('path')
  const oldUrl = getStringDataFromFormData('oldUrl')

  const isFileAllowed = file?.type && IMAGE_ALLOWED_TYPES.includes(file.type)

  if (!isFileAllowed || !filePath || !file) {
    throw createError({ statusCode: 400, message: 'Невалидный файл изображения' })
  }

  const supabase = serverSupabaseServiceRole<Database>(event)

  const { error } = await supabase.storage.from(DB_KEYS.PICTURES).upload(filePath, file.data, {
    contentType: file.type
  })

  const relativeOldUrlPath = oldUrl && getRelativeAvatarPathFromUrl(oldUrl)

  if (relativeOldUrlPath) {
    // Удаляем старую картинку после загрузки новой
    await supabase.storage.from(DB_KEYS.PICTURES).remove([relativeOldUrlPath])
  }

  if (error) {
    throw createError({ statusCode: 500, statusMessage: error.message })
  }

  const { data: { publicUrl } } = supabase.storage.from((DB_KEYS.PICTURES)).getPublicUrl(filePath)

  return { url: publicUrl }
})
