<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useAuthUser } from '~/composables/auth/user'
import { useSharedPageIndexing } from '~/composables/shared/page-indexing'
import { SHORT_TITLE } from '~/constants/app'
import { HEADER_PADDING_CLASSES } from '~/constants/classes'
import { useAuthUserProfileStore } from '~/store/auth/user-profile'
import { useAuthCurrentUserProfileStore } from '~/store/auth/current-user-profile'
import { useAuthProfileGetters } from '~/composables/auth/profile/getters'

definePageMeta({
  layout: 'main',
  middleware: 'check-authorization'
})

const { userBaseInfo } = useAuthUser()

const route = useRoute()
const routeUid = computed(() => route.params.uid as string)

const isOwner = computed(() => userBaseInfo.value?.uid === routeUid.value)

const authUserProfileStore = useAuthUserProfileStore()
const { loading: loadingProfile, profile } = storeToRefs(authUserProfileStore)
const { fetchProfileByUid } = authUserProfileStore

const authCurrentUserProfileStore = useAuthCurrentUserProfileStore()
const { profile: profileOwner, loading: loadingProfileOwner } = storeToRefs(authCurrentUserProfileStore)
const { fetchProfile: fetchProfileOwner } = authCurrentUserProfileStore

const loading = computed(() => loadingProfile.value || loadingProfileOwner.value)

const { userFullname } = useAuthProfileGetters(computed(() => profile.value))

useHead({
  title: `${SHORT_TITLE} - профиль пользователя ${userFullname.value}`,
})

useLazyAsyncData(`profile-${routeUid.value}`, async () => {
  // В случае первого захода в профиль после авторизации плагин 02.fetch-profile-current не сможет
  // подгрузить профиль текущего юзера. Подгружаем его вручную
  if (!profileOwner.value) {
    await fetchProfileOwner()
  }

  await fetchProfileByUid(routeUid.value)

  return true
})

useSharedPageIndexing('noindex, nofollow')
</script>

<template>
  <div
    class="relative min-h-screen overflow-hidden bg-gray-950 text-gray-100"
    :class="HEADER_PADDING_CLASSES"
  >
    <section class="container py-12 max-sm:py-8">
      <ProfileAuthInfoWrapper
        class="pt-4"
        :loading
        :profile="profile"
        :is-owner
      />
    </section>
  </div>
</template>
