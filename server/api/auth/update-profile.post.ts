// import { serverSupabaseServiceRole } from '#supabase/server'
import type { ProfileUpdateOptions } from '#shared/types/user'

export default defineEventHandler(async event => {
  const body = await readBody<ProfileUpdateOptions>(event)
  // const supabase = serverSupabaseServiceRole<Database>(event)


  console.log(body)
})
