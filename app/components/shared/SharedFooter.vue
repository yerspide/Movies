<script setup lang="ts">
import { DEVELOPMENT_START_FROM_YEAR, SHORT_TITLE } from '~/constants/app'
import { POISKKINO_OPEN_API_LINK } from '~/constants/links'
import { MOVIES_PATH_SOURCES } from '~/constants/movie-sources'
import { FOOTER_PAGES_LIST } from '~/constants/pages'
import { ROOT_PATH } from '~/constants/routes'
import { getYearsRangeTextWithCurrent } from '~/utils/time'

const { public: { appVersion } } = useRuntimeConfig()

const route = useRoute()

const currentYear = new Date().getFullYear()
const yearRange = getYearsRangeTextWithCurrent(DEVELOPMENT_START_FROM_YEAR, currentYear)

const dataSources = Object.values(MOVIES_PATH_SOURCES)
</script>

<template>
  <footer class="relative overflow-hidden border-t border-white/10 bg-gray-950 text-gray-300">
    <div class="container py-12 max-sm:py-9">
      <div class="grid gap-10 grid-cols-3 max-lg:grid-cols-1">
        <div class="flex flex-col gap-5">
          <NuxtLink
            :to="ROOT_PATH"
            class="inline-flex rounded-lg transition-opacity"
            :class="{ 'hover:opacity-80': route.path !== ROOT_PATH }"
            active-class="cursor-default"
          >
            <SharedLogo />
          </NuxtLink>

          <p class="max-w-md text-sm leading-6 text-gray-400">
            Исследуйте мир кино и&nbsp;сериалов: знакомьтесь с&nbsp;историями, находите новые жанры
            и&nbsp;выбирайте, что посмотреть дальше.
          </p>
        </div>

        <div class="flex flex-col gap-4">
          <h2 class="text-sm font-semibold uppercase tracking-wider text-white">
            Разделы
          </h2>

          <nav>
            <ul class="flex flex-col gap-3">
              <li v-for="link in FOOTER_PAGES_LIST" :key="link.id">
                <NuxtLink
                  :to="link.path"
                  active-class="pointer-events-none text-cyan-300!"
                  class="text-sm text-gray-400 transition-colors hover:text-cyan-300"
                >
                  {{ link.name }}
                </NuxtLink>
              </li>
            </ul>
          </nav>
        </div>

        <div class="flex flex-col gap-4">
          <h2 class="text-sm font-semibold uppercase tracking-wider text-white">
            О данных
          </h2>

          <p class="text-sm leading-6 text-gray-400">
            Каталог получает сведения о&nbsp;фильмах и&nbsp;сериалах через
            <NuxtLink
              :to="POISKKINO_OPEN_API_LINK"
              target="_blank"
              class="font-medium text-cyan-300 transition-colors hover:text-cyan-200 hover:underline"
            >
              PoiskKino API
            </NuxtLink>.

            Доступность полей зависит от&nbsp;данных, предоставленных API.
          </p>

          <ul class="flex flex-wrap gap-2">
            <li
              v-for="source in dataSources"
              :key="source.id"
              class="
                inline-flex items-center gap-2 rounded-full border border-white/10
                bg-white/5 px-3 py-1.5 text-xs text-gray-400
              "
            >
              <span class="size-1.5 rounded-full" :class="source.spotClass" />
              {{ source.name }}
            </li>
          </ul>
        </div>
      </div>

      <div
        class="
          mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5 text-xs text-gray-500
        "
      >
        <p>
          © {{ yearRange }} {{ SHORT_TITLE }}. Все права на оригинальные материалы принадлежат правообладателям.
        </p>

        <div class="flex flex-col items-end gap-x-4 gap-y-1">
          <p>Сделано для любителей кино</p>

          <p>
            Версия: <span class="font-bold text-gray-400">{{ appVersion }}</span>
          </p>
        </div>
      </div>
    </div>
  </footer>
</template>
