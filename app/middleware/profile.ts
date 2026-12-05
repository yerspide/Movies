import { useAuthUser } from "~/composables/auth/user"
import { PROFILE_PATH } from "~/constants/routes"

export default defineNuxtRouteMiddleware(() => {
  const { userBaseInfo } = useAuthUser()

  const uid = userBaseInfo.value?.uid

  if (uid) {
    return navigateTo({ path: `${PROFILE_PATH}/${uid}`, replace: true })
  }
})
