<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useAuthCurrentUserProfileStore } from '~/store/auth/current-user-profile'
import { HEADER_PADDING_CLASSES } from '~/constants/classes'
import { useSharedPageIndexing } from '~/composables/shared/page-indexing'
import { SHORT_TITLE } from '~/constants/app'

definePageMeta({
  middleware: ['check-authorization'],
  layout: 'main'
})

const authCurrentUserProfileStore = useAuthCurrentUserProfileStore()
const { profile, loading } = storeToRefs(authCurrentUserProfileStore)
const { updateProfile } = authCurrentUserProfileStore

useHead({
  title: `${SHORT_TITLE} - настройки пользователя`,
})

useSharedPageIndexing('noindex, nofollow')
</script>

<template>
  <div :class="HEADER_PADDING_CLASSES" class="min-h-screen bg-linear-to-b from-gray-900 to-gray-800 pb-10">
    <div class="container flex flex-col gap-30 pt-10 max-lg:gap-15">
      <h1 class="font-semibold text-3xl text-center max-lg:text-2xl max-md:text-xl">
        Здесь вы можете изменить всю информацию о&nbsp;себе
      </h1>

      <ProfileAuthInfoFormChange
        :profile
        :loading
        @submit="(event) => updateProfile(event.form, event.file)"
      />
    </div>
  </div>
</template>
