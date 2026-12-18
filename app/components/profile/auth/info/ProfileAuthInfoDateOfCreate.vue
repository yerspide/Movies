<script setup lang="ts">
import type { DateTextOptions } from '~/types/date.d'

interface Props {
  dateOfCreateOptions?: DateTextOptions | null
  loading?: boolean
}

defineProps<Props>()
</script>

<template>
  <div class="rounded-2xl border border-cyan-300/15 bg-cyan-300/5 p-5">
    <SharedSkeleton :loading class="rounded-full">
      <template #skeleton="{ skeletonClass }">
        <div class="mt-0.5 h-3 w-12" :class="skeletonClass" />
        <div class="mt-4 h-5 w-1/2" :class="skeletonClass" />
        <div class="mt-4 mb-0.5 h-3 w-1/2" :class="skeletonClass" />
      </template>

      <template v-if="dateOfCreateOptions" #default>
        <p class="text-xs font-semibold uppercase tracking-wider text-cyan-200/70">
          С нами
        </p>

        <p class="mt-2 text-2xl font-bold text-white">
          {{ dateOfCreateOptions.value }}
        </p>

        <p class="mt-1 text-sm text-gray-400">
          Дата регистрации аккаунта
        </p>
      </template>
    </SharedSkeleton>
  </div>
</template>
