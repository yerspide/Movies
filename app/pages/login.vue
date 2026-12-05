<script setup lang="ts">
import { useSharedPageIndexing } from '~/composables/shared/page-indexing'
import { SHORT_TITLE } from '~/constants/app'
import { ROOT_PATH, PROFILE_PATH } from '~/constants/routes'
import { useAuthUser } from '~/composables/auth/user'
import { useSharedNotification } from '~/composables/shared/notification'
import type { AuthorizationForm } from '~/types/form.d'
import type { AuthUserToken } from '#shared/types/user'
import { useSharedRequest } from '~/composables/shared/request'

useHead({
  title: `${SHORT_TITLE} - вход в аккаунт`,
})

definePageMeta({
  middleware: 'check-authorization'
})

const isFormFilling = ref(false)
const showWarningMessage = ref(true)

const { $resetPiniaStores } = useNuxtApp()

const { onRequest } = useSharedRequest()
const { signIn, signUp, setTokens, updateUserBaseInfoState } = useAuthUser()
const { showSuccessNotification } = useSharedNotification()

async function setAuthParams(
  user: { email?: string, id?: string } | null,
  tokens?: AuthUserToken | null
) {
  showSuccessNotification({
    title: 'Успешно!',
    text: 'Вы успешно вошли в аккаунт'
  })

  if (tokens) {
    await setTokens(tokens)
  }

  if (user?.id) {
    updateUserBaseInfoState({ uid: user.id, email: user.email! })

    showWarningMessage.value = false

    await navigateTo({ path: `${PROFILE_PATH}/${user.id}` })
  }
}

function onSignUp(form: AuthorizationForm) {
  onRequest(async () => {
    const { data: { user, session } } = await signUp(form)
    setAuthParams(user, session)
  })
}

function onSignIn(form: AuthorizationForm) {
 onRequest(async () => {
    const { data: { user, session } } = await signIn(form)
    setAuthParams(user, session)
 })
}

onBeforeMount(() => {
  $resetPiniaStores()
})

onBeforeRouteLeave((to, from) => {
  if (!isFormFilling.value || !showWarningMessage.value) {
    return
  }

  const leaveConfirm = confirm("Все заполненные данные будут потеряны, продолжить?")

  if (leaveConfirm) {
    showWarningMessage.value = false

    navigateTo(to)
  } else {
    navigateTo(from, { replace: true })
  }
})

useSharedPageIndexing('noindex, nofollow')
</script>

<template>
  <div
    class="
      relative flex items-center justify-center size-full min-h-screen
      bg-linear-to-b from-gray-900 to-gray-800
      max-md:items-stretch
    "
  >
    <NuxtLink
      v-animate="{ animationName: 'fade-in-right', delay: 1000 }"
      :to="ROOT_PATH"
      class="absolute top-3 left-3 max-md:z-3"
    >
      <SharedButton theme="gray" class="rounded-xl p-3 max-md:text-xs max-md:p-2">
        Вернуться на главную
      </SharedButton>
    </NuxtLink>

    <AuthorizationForm
      v-animate
      class="max-md:w-full max-md:pt-14"
      can-check-filling
      @submit:sign-up="onSignUp"
      @submit:sign-in="onSignIn"
      @form-fill="isFormFilling = $event"
    />
  </div>
</template>
