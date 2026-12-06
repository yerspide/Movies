import { getAuthUserMeApi } from '~/api/auth/user'
import { useAuthUser } from '~/composables/auth/user'

export default defineNuxtPlugin(async () => {
  const { updateUserBaseInfoState } = useAuthUser()
  const headers = useRequestHeaders(['cookie'])

  const { user } = await getAuthUserMeApi(headers)
  updateUserBaseInfoState(user)
})

