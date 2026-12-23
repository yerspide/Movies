<script setup lang="ts">
import { useSharedPageIndexing } from '~/composables/shared/page-indexing'
import { SHORT_TITLE } from '~/constants/app'
import { HEADER_PADDING_CLASSES } from '~/constants/classes'
import { PROFILE_PATH } from '~/constants/routes'
import { useAuthUser } from '~/composables/auth/user'
import { useSharedNotification } from '~/composables/shared/notification'
import type { AuthorizationForm } from '~/types/form.d'
import type { AuthUserToken } from '#shared/types/user'
import { useSharedRequest } from '~/composables/shared/request'

useHead({
  title: `${SHORT_TITLE} - вход в аккаунт`,
})

definePageMeta({
  middleware: 'check-authorization',
  layout: 'main'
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
  <section
    :class="HEADER_PADDING_CLASSES"
    class="w-without-scrollbar relative grow overflow-hidden bg-gray-950 text-gray-100"
  >
    <NuxtImg
      src="/images/avengers-endgame-poster.png"
      alt="Задний фон - постер фильма"
      width="600"
      height="890"
      preset="q80"
      sizes="600px"
      class="select-none absolute right-0 top-0 w-1/2 object-cover opacity-5 blur-md max-lg:hidden"
    />

    <div
      class="
        container flex max-w-5xl flex-col items-center py-14 text-center max-md:py-10 max-sm:py-8
      "
    >
      <div class="w-full max-w-150">
        <AuthorizationForm
          v-animate
          can-check-filling
          @submit:sign-up="onSignUp"
          @submit:sign-in="onSignIn"
          @form-fill="isFormFilling = true"
        />
      </div>

      <AuthorizationBenefits class="mt-12 w-full max-w-4xl max-sm:mt-9" />
    </div>
  </section>
</template>
