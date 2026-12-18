<script setup lang="ts">
interface Props {
  about?: string | null
  isOwner?: boolean
  loading?: boolean
}

defineProps<Props>()
</script>

<template>
  <article class="rounded-2xl border border-white/10 bg-gray-900/70 p-6 max-sm:p-5">
    <div class="flex items-center gap-3">
      <SharedSkeleton :loading>
        <template #skeleton="{ skeletonClass }">
          <div class="size-10 rounded-xl" :class="skeletonClass" />

          <div class="flex flex-col gap-2">
            <div class="h-4 w-30 rounded-full" :class="skeletonClass" />
            <div class="h-5 w-30 rounded-full" :class="skeletonClass" />
          </div>
        </template>

        <template #default>
            <div class="flex items-center justify-center size-10 rounded-xl bg-cyan-300/10 text-lg text-cyan-200">
            <Icon name="custom:star" class="text-cyan-300" />
          </div>

          <div class="flex flex-col gap-0.5">
            <p class="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Знакомство
            </p>
            <h2 class="text-lg font-semibold text-white">
              О себе
            </h2>
          </div>
        </template>
      </SharedSkeleton>
    </div>

    <div class="mt-5">
      <SharedSkeleton :loading>
        <template #skeleton="{ skeletonClass }">
          <div class="flex flex-col gap-3 pt-2">
            <div v-for="i in 3" :key="i" class="h-4 rounded-full" :class="skeletonClass" />
          </div>
        </template>

        <template #default>
          <p v-if="about" class="whitespace-pre-line wrap-break-word text-gray-300">
            {{ about }}
          </p>

          <p v-else-if="isOwner" class="leading-7 text-gray-400">
            Здесь пока пусто. Добавьте пару слов о&nbsp;себе — например, о&nbsp;любимых жанрах или фильмах.
          </p>

          <p v-else class="leading-7 text-gray-400">
            Пользователь пока не&nbsp;добавил описание.
          </p>
        </template>
      </SharedSkeleton>
    </div>
  </article>
</template>
