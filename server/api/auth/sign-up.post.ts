import { DB_KEYS } from '#shared/constants/db-keys'
import { serverSupabaseServiceRole } from '#supabase/server'

import { EMAIL_REGEXP } from '#shared/constants/regexp'
import { Length } from '#shared/types/enum'

export default defineEventHandler(async event => {
  const supabase = serverSupabaseServiceRole<Database>(event)

  const { email, password, firstName, lastName }: UserBaseInfo = await readBody(event)

  const isEmailValid = EMAIL_REGEXP.test(email)
  const isPasswordValid = password.length >= Length.PASSWORD
  const isFirstNameValid = firstName.trim().length > Length.TEXT
  const isLastNameValid = lastName.trim().length > Length.TEXT

  if (!isEmailValid || !isPasswordValid || !isFirstNameValid || !isLastNameValid) {
    throw createError({ status: 400, message: 'Данные не проходят валидацию' })
  }

  const response = await supabase.auth.signUp({ email, password })

  if (response.error) {
    throw createError({ statusCode: response.error.status, statusText: response.error.code })
  }

  if (!response.data.user?.id) {
    throw createError({ status: 502, message: 'При регистрации не создался id пользователя' })
  }

  // Создаем нового пользователя в базе сразу после регистрации
  await supabase.from(DB_KEYS.PROFILES).insert([
    {
      uid: response.data.user.id,
      email,
      firstName,
      lastName,
      avatarUrl: '',
      searchFullName: [firstName, lastName].join(' '),
      favoriteMovieIds: []
    }
  ])

  return response
})
