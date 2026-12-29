<script setup lang="ts">
import { searchMoviesByNameApi } from '~/api/poiskkino'
import { useAuthProfileFavoriteMovie } from '~/composables/auth/profile/favorite-movie'
import { usePoiskkinoFetch } from '~/composables/poiskkino/fetch'
import { usePoiskKinoSharedFilterQuerySearch } from '~/composables/poiskkino/shared/filter/query-search'
import { useSharedAllMeta } from '~/composables/shared/all-meta'
import { DEFAULT_CINEMA_SEARCH_DESCRIPTION, DEFAULT_CINEMA_SEARCH_TITLE } from '~/constants/app'
import { HEADER_PADDING_CLASSES } from '~/constants/classes'
import { SEARCH_CINEMA_EMPTY_RESULT } from '~/constants/movie-filters'
import type { MovieSearchDto } from '~/types/poiskkino'

definePageMeta({
  layout: 'main'
})

const { searchStr, searchStrDebounced } = usePoiskKinoSharedFilterQuerySearch()

const { data: searchResults, error: searchError, pending: isSearchLoading } = await usePoiskkinoFetch(
  'cinema-search',
  () => searchStr.value ? searchMoviesByNameApi(searchStr.value) : SEARCH_CINEMA_EMPTY_RESULT,
  {
    watch: [searchStrDebounced],
    lazy: true
  }
)

const movies = ref<MovieSearchDto[]>([])
const currentPage = ref(1)
const totalPages = ref(1)
const isLoadingMore = ref(false)
const loadingMoreErrorMessage = ref('')

watch(searchResults, (response) => {
  movies.value = response?.docs ?? []
  currentPage.value = response?.page ?? 1
  totalPages.value = response?.pages ?? 1
  loadingMoreErrorMessage.value = ''
}, { immediate: true })

const hasNextPage = computed(() => currentPage.value < totalPages.value)

async function loadNext() {
  if (!hasNextPage.value || isLoadingMore.value || !searchStr.value) {
    return
  }

  isLoadingMore.value = true
  loadingMoreErrorMessage.value = ''

  try {
    const queryAtRequest = searchStr.value
    const response = await searchMoviesByNameApi(queryAtRequest, currentPage.value + 1)

    if (!response.data) {
      return
    }

    movies.value.push(...response.data.docs)
    currentPage.value = response.data.page
    totalPages.value = response.data.pages
  } catch {
    loadingMoreErrorMessage.value = 'Не удалось загрузить ещё результаты.'
  } finally {
    isLoadingMore.value = false
  }
}

const {
  canSave,
  favoredMoviesIds,
  toggleFavorite
} = useAuthProfileFavoriteMovie()

const searchInputRef = ref<HTMLInputElement>()

function onBlurInput() {
  searchInputRef.value?.blur()
}

useSharedAllMeta({
  title: DEFAULT_CINEMA_SEARCH_TITLE,
  description: DEFAULT_CINEMA_SEARCH_DESCRIPTION
})
</script>

<template>
  <section
    class="w-without-scrollbar relative min-h-[70vh] bg-gray-950 text-gray-100"
    :class="HEADER_PADDING_CLASSES"
  >
    <div class="relative z-2 container py-12 max-sm:py-8">
      <SharedPageHead class="mb-8 mt-8 max-w-2xl">
        <template #eyebrow>
          Поиск
        </template>

        <template #title>
          Найдите фильм или сериал
        </template>

        <template #description>
          Введите название — результаты появятся автоматически.
        </template>
      </SharedPageHead>

      <div class="mb-8" role="search">
        <label for="cinema-search" class="mb-2 block text-sm text-gray-300">
          Название
        </label>

        <div class="grid grid-cols-[1fr_64px] max-w-2xl gap-2">
          <CinemaSharedUiInput
            ref="searchInputRef"
            v-model="searchStr"
            placeholder="Например, Интерстеллар"
            class="w-full max-w-2xl"
            @keyup.enter="onBlurInput"
          />

          <SharedVisualTransitionFade>
            <SharedButton
              v-if="searchStr"
              theme="link"
              type="button"
              class="text-sm"
              @click="searchStr = ''"
            >
              Очистить
            </SharedButton>
          </SharedVisualTransitionFade>
        </div>
      </div>

      <div class="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div class="flex flex-col gap-1">
          <p class="text-sm text-gray-400">
            Результаты поиска
          </p>

          <h2 class="text-2xl font-semibold text-white">
            {{ searchStr ? `По запросу «${searchStr}»` : 'Введите название для поиска' }}
          </h2>
        </div>

        <span
          v-if="movies.length"
          v-animate
          class="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-gray-300"
        >
          {{ searchResults?.total ?? movies.length }} найдено
        </span>
      </div>

      <div
        v-if="isSearchLoading"
        class="grid grid-cols-4 gap-4 max-xl:grid-cols-3 max-md:grid-cols-2 max-sm:grid-cols-1"
      >
        <CinemaSharedCard
          v-for="item in 8"
          :key="item"
          loading
        />
      </div>

      <div
        v-else-if="searchError"
        class="rounded-2xl border border-red-400/20 bg-red-400/5 p-6 text-red-200"
      >
        <h3 class="font-semibold">
          Результаты не удалось загрузить
        </h3>
        <p class="mt-2 text-sm text-red-200/80">
          Попробуйте изменить запрос или повторить попытку позднее.
        </p>
      </div>

      <div
        v-else-if="searchStr && !movies.length"
        class="rounded-2xl border border-white/10 bg-gray-900/70 px-6 py-16 text-center"
      >
        <p class="text-lg font-semibold text-white">
          Ничего не найдено
        </p>

        <p class="mt-2 text-sm text-gray-400">
          Проверьте название или попробуйте попытку позднее.
        </p>
      </div>

      <div
        v-else-if="!searchStr"
        class="rounded-2xl border border-white/10 bg-gray-900/70 px-6 py-16 text-center"
      >
        <Icon name="custom:magnify" class="mx-auto text-3xl text-cyan-300/70" />
        <p class="mt-4 text-lg font-semibold text-white">
          Начните вводить название
        </p>
        <p class="mt-2 text-sm text-gray-400">
          Поиск по&nbsp;фильму или сериалу сработает автоматически.
        </p>
      </div>

      <div
        v-else
        class="grid grid-cols-4 gap-4 max-xl:grid-cols-3 max-md:grid-cols-2 max-sm:grid-cols-1"
      >
        <CinemaSharedCard
          v-for="movie in movies"
          :key="movie.id"
          :movie
          :can-save
          :is-favored="favoredMoviesIds?.includes(movie.id)"
          @toggle-favorite="toggleFavorite(movie.id)"
        />
      </div>

      <p
        v-if="loadingMoreErrorMessage"
        class="mt-5 rounded-xl border border-red-400/20 bg-red-400/5 p-4 text-sm text-red-200"
      >
        {{ loadingMoreErrorMessage }}
      </p>

      <div v-if="hasNextPage" class="mt-8 flex justify-center">
        <LazyCinemaSharedUiButton
          :disabled="isLoadingMore"
          @click="loadNext"
        >
          {{ isLoadingMore ? 'Загрузка' : 'Показать ещё' }}
        </LazyCinemaSharedUiButton>
      </div>
    </div>

    <ClientOnly>
      <SharedPageDecorateSpots />
    </ClientOnly>
  </section>
</template>
