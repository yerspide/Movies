import { serverSupabaseServiceRole } from '#supabase/server'

export default defineEventHandler(async event => {
  const supabase = serverSupabaseServiceRole<Database>(event)

  const { email, password }: UserSignInfo = await readBody(event)

  const response = await supabase.auth.signInWithPassword({ email, password })

  if (response.error) {
    throw createError({ statusCode: response.error.status, statusText: response.error.code })
  }

  return response
})
