<script setup lang="ts">
import { SHORT_TITLE } from '~/constants/app'
import { ROOT } from '~/constants/routes'
import { useSharedPageIndexing } from '~/composables/shared/page-indexing'

useHead({
  title: `${SHORT_TITLE} - вход в аккаунт`,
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
      :to="ROOT"
      class="absolute top-3 left-3 max-md:z-3"
    >
      <SharedButton theme="gray" class="rounded-xl p-3 max-md:text-xs max-md:p-2">
        Вернуться на главную
      </SharedButton>
    </NuxtLink>

    <AuthorizationForm v-animate="{ disableMobile: true }" class="max-md:w-full max-md:pt-14" />
  </div>
</template>