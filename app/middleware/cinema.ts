import { CINEMA_SEARCH_PATH } from "~/constants/routes"

export default defineNuxtRouteMiddleware(() => {
  return navigateTo({ path: CINEMA_SEARCH_PATH })
})
