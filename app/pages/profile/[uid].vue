<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useAuthUser } from '~/composables/auth/user'
import { useSharedPageIndexing } from '~/composables/shared/page-indexing'
import { SHORT_TITLE } from '~/constants/app'
import { HEADER_PADDING_CLASSES } from '~/constants/classes'
import { useAuthCurrentUserProfileStore } from '~/store/auth/current-user-profile'

definePageMeta({
  layout: 'main',
  middleware: 'check-authorization'
})

useHead({
  title: `${SHORT_TITLE} - профиль пользователя`,
})

const { userBaseInfo } = useAuthUser()

const route = useRoute()
const routeUid = computed(() => route.params.uid)

const isOwner = computed(() => userBaseInfo.value?.uid === routeUid.value)

const authCurrentUserProfile = useAuthCurrentUserProfileStore()
const { loading, profile } = storeToRefs(authCurrentUserProfile)
const { fetchProfile: fetchProfileOwner } = authCurrentUserProfile

useSharedPageIndexing('noindex, nofollow')

useLazyAsyncData(`profile-${routeUid.value}`, async () => {
  if (isOwner.value) {
    await fetchProfileOwner()
  }

  return true
})
</script>

<template>
  <div
    class="min-h-screen bg-linear-to-b from-gray-900 to-gray-800"
    :class="HEADER_PADDING_CLASSES"
  >
    <section class="container">
      <ProfileAuthInfoWrapper
      class="pt-10"
      :loading
      :profile="profile"
      :is-owner
      />
    </section>
  </div>
</template>
