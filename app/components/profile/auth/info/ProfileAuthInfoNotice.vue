<script setup lang="ts">
import { PROFILE_SETTINGS_PATH } from '~/constants/routes'

interface Props {
  loading?: boolean
  isOwner?: boolean
}

defineProps<Props>()
</script>

<template>
  <div class="rounded-2xl border border-white/10 bg-gray-900/70 p-5">
    <SharedSkeleton :loading class="rounded-full">
      <template #skeleton="{ skeletonClass }">
        <div class="mt-0.5 h-4 w-full" :class="skeletonClass" />

        <div class="flex flex-col gap-3.5 mt-6">
          <div
            v-for="(skeletonWidth, idx) in ['w-full', 'w-full', 'w-1/2']"
            :key="idx"
            class="h-2.5"
            :class="[skeletonWidth, skeletonClass]"
          />
        </div>

        <div class="mt-7 w-full h-4" :class="skeletonClass" />
      </template>

      <template #default>
        <h2 class="text-sm font-semibold uppercase tracking-wider text-gray-300">
          Ваше пространство
        </h2>

        <p class="mt-3 text-sm leading-6 text-gray-400">
          Обновляйте информацию о&nbsp;себе и&nbsp;исследуйте каталог, чтобы найти истории для следующего просмотра.
        </p>

        <NuxtLink
          v-if="isOwner"
          :to="PROFILE_SETTINGS_PATH"
          class="
            group mt-5 flex items-center gap-2 text-sm font-semibold text-cyan-300
            transition hover:text-cyan-200
          "
        >
          <span>
            Настроить профиль
          </span>

          <Icon name="custom:arrow-right" class="transition-transform group-hover:translate-x-0.5" />
        </NuxtLink>
      </template>
    </SharedSkeleton>
  </div>
</template>
