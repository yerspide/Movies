import { DB_KEYS } from '#shared/constants/db-keys'
import type { ProfileRequestUid } from '#shared/types/user'
import { serverSupabaseServiceRole } from '#supabase/server'

export default defineEventHandler(async event => {
  const { uid } = getQuery<ProfileRequestUid>(event)
  const supabase = serverSupabaseServiceRole<Database>(event)

  const { data, error } = await supabase
    .from(DB_KEYS.PROFILES)
    .select()
    .eq('uid', uid)
    .maybeSingle()

  if (error) {
    throw createError({ message: error.message })
  }

  return data
})
