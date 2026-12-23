import type { AuthUserToken, UserMainInfo } from '#shared/types/user'
import { authUserSignUpApi, authUserSignInApi } from '~/api/auth/user'
import { USER_STATE_KEY } from '~/constants/state'

type StateType = UserMainInfo | null | undefined

export function useAuthUser() {
  const supabase = useSupabaseClient()

  /*
    undefined - пользователь с сервера еще не получен
    null - сервер ответил что пользователь не авторизован - isLoggedOut
    { ... } - данные актуального пользователя - isLoggedIn
  */
  const userBaseInfo = useState<StateType>(USER_STATE_KEY, () => undefined)

  const isLoggedIn = computed(() => !!userBaseInfo.value)
  const isLoggedOut = computed(() => userBaseInfo.value === null)

  function signUp(body: UserBaseInfo) {
    return authUserSignUpApi(body)
  }

  function signIn({ email, password }: UserSignInfo) {
    return authUserSignInApi({ email, password })
  }

  async function signOut() {
    await supabase.auth.signOut({ scope: 'local' })
    userBaseInfo.value = undefined
  }

  function setTokens({ access_token, refresh_token }: AuthUserToken) {
    return supabase.auth.setSession({
      access_token,
      refresh_token
    })
  }

  function updateUserBaseInfoState(data: StateType) {
    userBaseInfo.value = data
  }


  return {
    userBaseInfo,
    isLoggedIn,
    isLoggedOut,
    signIn,
    signUp,
    signOut,
    setTokens,
    updateUserBaseInfoState
  }
}
