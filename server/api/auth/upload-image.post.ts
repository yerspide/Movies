import { IMAGE_ALLOWED_TYPES } from '#shared/constants/image'
import { serverSupabaseServiceRole } from '#supabase/server'
import { DB_KEYS } from '#shared/constants/db-keys'

export default defineEventHandler(async (event) => {
  const formData = await readMultipartFormData(event)

  const file = formData?.find(({ name }) => name === 'file')
  const filePath = formData?.find(({ name }) => name === 'path')?.data.toString()

  const isFileAllowed = file?.type && IMAGE_ALLOWED_TYPES.includes(file.type)

  if (!isFileAllowed || !filePath || !file) {
    throw createError({ statusCode: 400, message: 'Невалидный файл изображения' })
  }

  const supabase = serverSupabaseServiceRole<Database>(event)

  const { error } = await supabase.storage.from(DB_KEYS.PICTURES).upload(filePath, file.data, {
    contentType: file.type
  })

  if (error) {
    throw createError({ statusCode: 500, statusMessage: error.message })
  }

  const { data: { publicUrl } } = supabase.storage.from((DB_KEYS.PICTURES)).getPublicUrl(filePath)

  return { url: publicUrl }
})
