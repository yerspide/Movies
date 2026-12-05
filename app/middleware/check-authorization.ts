import { useAuthUser } from '~/composables/auth/user'
import { LOGIN_PATH, ROOT_PATH } from "~/constants/routes"

export default defineNuxtRouteMiddleware((to) => {
  const { isSignedOut, isLoggedIn } = useAuthUser()

  if (isSignedOut.value && to.path !== LOGIN_PATH) {
    return navigateTo({ path: LOGIN_PATH, replace: true })
  }

  if (isLoggedIn.value && to.path === LOGIN_PATH) {
    return navigateTo({ path: ROOT_PATH, replace: true })
  }
})
