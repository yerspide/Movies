<script setup lang="ts">
import { useAuthUser } from '~/composables/auth/user'
import { LOGIN_PATH, PROFILE_PATH } from '~/constants/routes'

const { isLoggedIn, userBaseInfo } = useAuthUser()

const profilePath = computed(() => {
  return userBaseInfo.value?.uid ? `${PROFILE_PATH}/${userBaseInfo.value.uid}` : LOGIN_PATH
})
</script>

<template>
  <article
    v-animate
    class="
      relative overflow-hidden rounded-3xl border border-cyan-200/15
      bg-linear-to-br from-cyan-950/70 via-gray-900 to-indigo-950/70 p-8
      shadow-2xl shadow-cyan-950/20 max-sm:p-6
    "
  >
    <div class="relative z-2 flex flex-wrap items-center justify-between gap-8">
      <div class="flex flex-col gap-3 max-w-2xl">
        <p
          v-animate="{ animationName: 'fade-in-right', delay: 300 }"
          class="text-xs font-semibold uppercase tracking-widest text-cyan-300"
        >
          Ваша личная коллекция
        </p>

        <h2
          v-animate="{ animationName: 'fade-in-right', delay: 600 }"
          class="text-3xl font-bold text-white max-md:text-2xl"
        >
          Сохраняйте фильмы, к&nbsp;которым хочется вернуться
        </h2>

        <p
          v-animate="{ animationName: 'fade-in-right', delay: 900 }"
          class="text-gray-300"
        >
          Добавляйте понравившиеся фильмы и&nbsp;сериалы в&nbsp;подборку — всё сохранённое будет собрано в&nbsp;вашем профиле.
        </p>
      </div>

      <NuxtLink
        :to="profilePath"
        class="max-md:w-full"
        v-animate="{ animationName: 'fade-in-up', delay: 900 }"
      >
        <SharedButton
          theme="cyan"
          tabindex="-1"
          class="p-2 rounded-md flex-row-reverse justify-center font-semibold w-full"
          custom-icon-name="custom:arrow-right"
        >
          {{ isLoggedIn ? 'Открыть мою подборку' : 'Создать свою подборку' }}
        </SharedButton>
      </NuxtLink>
    </div>

    <SharedVisualSpot
      bg-class="bg-cyan-300/20"
      size-class="size-48"
      blur-class="blur-[90px]"
      class="pointer-events-none absolute -right-16 -top-20"
    />
  </article>
</template>
