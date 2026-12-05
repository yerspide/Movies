import { safeExecute } from '#shared/utils/request'
import { serverSupabaseUser } from '#supabase/server'
import type { UserMainInfo } from '#shared/types/user'

export default defineEventHandler(async event => {
  const serverUser = await safeExecute(() => serverSupabaseUser(event))

  // Проверяем что пользователь авторизован
  if (!serverUser) {
    return {
      user: null
    }
  }

  return <{ user: UserMainInfo }>{
    user: {
      uid: serverUser.sub,
      email: serverUser.email
    }
  }
})
