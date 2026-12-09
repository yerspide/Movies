import { storeToRefs } from 'pinia'
import { useAuthCurrentUserProfileStore } from '~/store/auth/current-user-profile'
import { useAuthUser } from "~/composables/auth/user"

export default defineNuxtPlugin(async () => {
  const { isLoggedIn, userBaseInfo } = useAuthUser()

  if (!isLoggedIn.value) {
    return
  }

  const authCurrentUserProfileStore = useAuthCurrentUserProfileStore()
  const { profile } = storeToRefs(authCurrentUserProfileStore)
  const { fetchProfile } = authCurrentUserProfileStore

  const hasValidInfo = computed(() => !!profile.value && userBaseInfo.value?.uid === profile.value.uid)

  // Если пользователя нет или он невалиден получаем актуальные данные
  if (!hasValidInfo.value) {
    await fetchProfile()
  }
})
