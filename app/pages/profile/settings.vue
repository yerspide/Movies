<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useSharedPageIndexing } from '~/composables/shared/page-indexing'
import { SHORT_TITLE } from '~/constants/app'
import { HEADER_PADDING_CLASSES } from '~/constants/classes'
import { PROFILE_PATH } from '~/constants/routes'
import { useAuthCurrentUserProfileStore } from '~/store/auth/current-user-profile'
import type { ProfileUpdateOptions } from '#shared/types/user'

definePageMeta({
  middleware: ['check-authorization'],
  layout: 'main'
})

const authCurrentUserProfileStore = useAuthCurrentUserProfileStore()
const { profile, loading } = storeToRefs(authCurrentUserProfileStore)
const { updateProfile } = authCurrentUserProfileStore

function onSubmitChanges({ form, file }: { form: ProfileUpdateOptions; file?: File }) {
  updateProfile(form, file)
}

useHead({
  title: `${SHORT_TITLE} - настройки пользователя`,
})

useSharedPageIndexing('noindex, nofollow')
</script>

<template>
  <div
    :class="HEADER_PADDING_CLASSES"
    class="relative min-h-screen overflow-hidden bg-gray-950 pb-16 text-gray-100"
  >
    <div class="relative z-2 container py-12 max-sm:py-8">
      <NuxtLink
        v-if="profile?.uid"
        :to="`${PROFILE_PATH}/${profile.uid}`"
        class="mb-8 inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-cyan-200"
      >
        <Icon name="custom:arrow-left" />
        Вернуться в профиль
      </NuxtLink>

      <SharedPageHead class="mb-9 max-w-2xl">
        <template #eyebrow>
          Ваш аккаунт
        </template>

        <template #title>
          Настройки профиля
        </template>

        <template #description>
          Поделитесь тем, как к&nbsp;вам обращаться, добавьте фотографию и&nbsp;расскажите немного о себе.
          Изменения станут видны в&nbsp;вашем профиле.
        </template>
      </SharedPageHead>

      <div class="grid items-start grid-cols-12 gap-6 max-xl:grid-cols-1">
        <div
          class="
            col-span-9 overflow-hidden rounded-3xl border border-white/10 bg-gray-900/80 shadow-2xl shadow-black/20
            max-xl:col-span-1
          "
        >
          <div class="border-b border-white/10 px-6 py-5 max-sm:px-4">
            <h2 class="text-lg font-semibold text-white">
              Личная информация
            </h2>

            <p class="mt-1 text-sm text-gray-400">
              Заполните поля и сохраните обновлённый профиль.
            </p>
          </div>
          <div class="p-6 max-sm:p-4">
            <ProfileAuthInfoFormChange
              :profile
              :loading
              @submit="onSubmitChanges"
            />
          </div>
        </div>

        <aside class="flex flex-col gap-5 col-span-3 max-xl:col-span-1">
          <SettingsAuthDescriptionCard />

         <SettingsAuthHintCard />
        </aside>
      </div>
    </div>

    <ClientOnly>
      <SharedPageDecorateSpots />
    </ClientOnly>
  </div>
</template>
