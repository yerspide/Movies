import { serverSupabaseServiceRole, serverSupabaseUser } from '#supabase/server'
import { DB_KEYS } from '#shared/constants/db-keys'
import type { ProfileUpdateOptions } from '#shared/types/user'

export default defineEventHandler(async event => {
  const body = await readBody<ProfileUpdateOptions>(event)
  const supabase = serverSupabaseServiceRole<Database>(event)
  const user = await serverSupabaseUser(event)
  const uid = user?.sub

  if (!uid) {
    throw createError({ statusCode: 500, message: 'Пользователь не найден' })
  }

  const { error } = await supabase.from(DB_KEYS.PROFILES).update(body).eq('uid', uid)

  if (error) {
    throw createError({ message: error.message })
  }
})
