<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { getMoviesListPageableApi } from '~/api/poiskkino'
import { usePoiskkinoFetch } from '~/composables/poiskkino/fetch'
import { usePoiskKinoSharedFilterGenresOptions } from '~/composables/poiskkino/shared/filter/genres-options'
import { usePoiskKinoMoviePageable } from '~/composables/poiskkino/shared/movie-pageable'
import { usePoiskkinoSharedQuery } from '~/composables/poiskkino/shared/query'
import { CINEMA_SEARCH_PATH } from '~/constants/routes'
import { usePoiskKinoSharedGenresStore } from '~/store/poiskkino/shared/genres'
import type { MovieType, MoviesDto } from '~/types/poiskkino'

interface Props {
  defaultContentType: MovieType
  eyebrow: string
  heading: string
  description: string
  catalogName: string
  canSave?: boolean
  favoredMoviesIds?: number[]
}

const props = defineProps<Props>()

interface Emits {
  toggleFavorite: [number]
}

const emit = defineEmits<Emits>()

const {
  genre,
  year,
  sort,
  type,
  rating,
  queryForRequest,
  hasChanges,
  applyQueryForRequest,
  reset: resetQuery
} = usePoiskkinoSharedQuery({ movieType: props.defaultContentType })

const poiskKinoSharedGenresStore = usePoiskKinoSharedGenresStore()
const { genresList, isLoading: isGenresLoading } = storeToRefs(poiskKinoSharedGenresStore)
const { getMovieGenres } = poiskKinoSharedGenresStore
const { options: genresOptions } = usePoiskKinoSharedFilterGenresOptions(genresList)

// Добавляем задержку применения изменений чтобы при случае ввода в инпут не спамить запросами

const { data: moviesData, error: moviesError, pending: isMoviesLoading } = await usePoiskkinoFetch<MoviesDto>(
  `poiskkino-${props.defaultContentType}`,
    () => getMoviesListPageableApi(queryForRequest.value),
  {
    watch: [queryForRequest],
    lazy: true
  }
)

const {
  hasNextPage,
  movieCards,
  isLoadingMore,
  loadingMoreErrorMessage,
  loadNext
} = usePoiskKinoMoviePageable({
  data: moviesData,
  requestQuery: computed(() => queryForRequest.value)
})

await usePoiskkinoFetch('poiskkino-title-genres', getMovieGenres, {
  lazy: true
})

const GRID_TEMPLATE_CLASS = 'grid-cols-[260px_minmax(0,1fr)] max-lg:grid-cols-1'
</script>

<template>
  <div class="relative min-h-[70vh] bg-gray-950 text-gray-100">
    <div class="relative z-2 container py-12 max-sm:py-8">
      <SharedPageHead class="mb-9 mt-8 max-w-2xl">
        <template #eyebrow>
          {{ eyebrow }}
        </template>

        <template #title>
          {{ heading }}
        </template>

        <template #description>
          {{ description }}
        </template>

        <template #after>
          <p class="text-base">
            Попробуйте так же
            <NuxtLink :to="CINEMA_SEARCH_PATH" class="text-cyan-300 hover:text-cyan-400">
              поиск по названиям
            </NuxtLink>
          </p>
        </template>
      </SharedPageHead>

      <div class="grid items-start gap-6" :class="GRID_TEMPLATE_CLASS">
        <CinemaSharedMenu
          v-model:genre="genre"
          v-model:year="year"
          v-model:rating="rating"
          v-model:type="type"
          v-model:sort="sort"
          :genres-options="genresOptions"
          :genres-loading="isGenresLoading"
          :has-changes
          class="sticky top-24 max-lg:static"
          @apply="applyQueryForRequest"
          @reset="resetQuery"
        />

        <div class="flex flex-col">
          <div class="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p class="text-sm text-gray-400">
                {{ catalogName }}
              </p>

              <h2 class="mt-1 text-2xl font-semibold text-white">
                Что посмотреть
              </h2>
            </div>

            <span
              v-if="movieCards.length"
              v-animate
              class="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-gray-300"
            >
              {{ movieCards.length }} в подборке
            </span>
          </div>

          <div
            v-if="isMoviesLoading"
            class="grid grid-cols-3 gap-4 max-md:grid-cols-2 max-sm:grid-cols-1"
          >
             <CinemaSharedCard
              v-for="item in 6"
              :key="item"
              loading
            />
          </div>

          <div
            v-else-if="moviesError"
            class="rounded-2xl border border-red-400/20 bg-red-400/5 p-6 text-red-200"
          >
            <h3 class="font-semibold">
              {{ catalogName }} не удалось загрузить
            </h3>

            <p class="mt-2 text-sm text-red-200/80">
              Попробуйте изменить запрос или повторить попытку позднее.
            </p>

            <p class="mt-2 text-sm text-red-200/80">
              Из возможных причин: Превышен лимит запросов
            </p>
          </div>

          <div
            v-else-if="!movieCards.length"
            class="rounded-2xl border border-white/10 bg-gray-900/70 px-6 py-16 text-center"
          >
            <p class="text-lg font-semibold text-white">
              По этим фильтрам ничего не нашлось
            </p>

            <p class="mt-2 text-sm text-gray-400">
              Измените условия поиска или сбросьте фильтры.
            </p>

             <LazyCinemaSharedUiButton class="mt-5" @click="resetQuery">
              Сбросить фильтры
            </LazyCinemaSharedUiButton>
          </div>

          <div v-else class="grid grid-cols-3 gap-4 max-md:grid-cols-2 max-sm:grid-cols-1">
            <CinemaSharedCard
              v-for="movie in movieCards"
              :key="movie.id"
              :movie
              :can-save
              :is-favored="favoredMoviesIds?.includes(movie.id)"
              @toggle-favorite="emit('toggleFavorite', movie.id)"
            />
          </div>

          <div
            v-if="loadingMoreErrorMessage"
            class="mt-5 rounded-xl border border-red-400/20 bg-red-400/5 p-4 text-sm text-red-200"
          >
            {{ loadingMoreErrorMessage }}
          </div>
        </div>
      </div>

      <!-- Грид нужен чтобы корректно позиционировалась кнопка и боковое меню внизу страницы не переходило на границы этого блока -->
      <div
        v-if="hasNextPage"
        class="grid mt-8"
        :class="GRID_TEMPLATE_CLASS"
      >
        <LazyCinemaSharedUiButton
          class="col-start-2 w-fit mx-auto max-lg:col-start-1"
          :disabled="isLoadingMore"
          @click="loadNext"
        >
          {{ isLoadingMore ? 'Загрузка' : 'Показать еще' }}
        </LazyCinemaSharedUiButton>
      </div>
    </div>

    <ClientOnly>
      <SharedPageSpotsDecorate />
    </ClientOnly>
  </div>
</template>
