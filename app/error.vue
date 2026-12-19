<script setup lang="ts">
import type { NuxtError } from '#app'
import { ROOT_PATH } from '~/constants/routes'

interface Props {
  error: NuxtError
}

const props = defineProps<Props>()

const isNotFound = computed(() => props.error.status === 404)
const statusCode = computed(() => props.error.status || 500)
const description = computed(() => isNotFound.value
  ? 'Такой страницы не существует'
  : 'Не удалось загрузить эту страницу. Попробуйте вернуться на главную и зайти ещё раз.'
)

function goToRoot() {
  clearError()
  navigateTo({ path: ROOT_PATH })
}

useHead({
  title: 'Что-то пошло не так',
  link: [
    {
      rel: 'icon',
      type: 'image/svg+xml',
      href: '/icons/logo-error.svg'
    }
  ]
})
</script>

<template>
  <main
    class="
      relative flex min-h-screen items-center justify-center overflow-hidden bg-gray-950 px-5 py-16 text-gray-100
    "
  >
    <div class="container relative flex flex-col items-center text-center">
      <Icon
        v-animate
        :name="isNotFound ? 'custom:magnify' : 'custom:info-box-outline'"
        class="text-[70px]"
      />

      <div class="flex flex-col gap-4 mt-4">
        <h1 v-animate class="max-w-2xl text-5xl font-bold tracking-tight text-white max-md:text-4xl">
          Что-то пошло не так
        </h1>

        <p v-animate="{ delay: 500 }" class="font-semibold uppercase tracking-widest text-red-700">
          Ошибка {{ statusCode }}
        </p>

        <p v-animate="{ delay: 800 }" class="max-w-lg text-base leading-7 text-gray-400">
          {{ description }}
        </p>
      </div>

      <SharedButton
        v-animate="{ delay: 800 }"
        theme="cyan"
        custom-icon-name="custom:grid"
        icon-class="size-5"
        class="mt-8 justify-center rounded-xl px-5 py-3 font-semibold transition-colors"
        @click="goToRoot"
      >
        Вернуться на главную
      </SharedButton>


      <SharedVisualSpot
        v-animate="{ delay: 500, animationName: 'fade-in-down' }"
        bg-class="bg-red-300"
        size-class="size-30"
        blur-class="blur-[120px]"
        class="absolute -bottom-10 right-0"
      />

      <SharedVisualSpot
        v-animate="{ delay: 500, animationName: 'fade-in-down' }"
        bg-class="bg-cyan-300"
        size-class="size-30"
        blur-class="blur-[120px]"
        class="absolute top-0 left-0"
      />
    </div>
  </main>
</template>
