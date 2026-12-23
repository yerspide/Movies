<script setup lang="ts">
import { getMovieByIdApi } from '~/api/poiskkino'
import { useAuthProfileFavoriteMovie } from '~/composables/auth/profile/favorite-movie'
import { usePoiskkinoFetch } from '~/composables/poiskkino/fetch'
import { usePoiskkinoSharedCinemaGetters } from '~/composables/poiskkino/shared/cinema/getters'
import { usePoiskKionSharedCinemaMeta } from '~/composables/poiskkino/shared/cinema/meta'
import { useSharedPageIndexing } from '~/composables/shared/page-indexing'
import { HEADER_PADDING_CLASSES } from '~/constants/classes'
import { MOVIES_PATH } from '~/constants/routes'
import type { MovieDto } from '~/types/poiskkino'

definePageMeta({
  layout: 'main'
})

const route = useRoute()
const movieId = computed(() => Number(route.params.id))

if (!Number.isSafeInteger(movieId.value) || movieId.value < 1) {
  throw createError({ statusCode: 404, statusMessage: 'Фильм не найден' })
}

const {
  data: movie,
  error,
  pending: loading
} = await usePoiskkinoFetch<MovieDto>(
  `poiskkino-movie-${movieId.value}`,
  () => getMovieByIdApi(movieId.value),
  {
    lazy: true
  }
)

if (error.value) {
  throw createError({ statusCode: 404, statusMessage: 'Фильм не найден' })
}

const movieComputed = computed(() => movie.value)

const {
  movieName,
  actors,
  ratingList,
  facts,
  backdropUrl
} = usePoiskkinoSharedCinemaGetters(movieComputed)

const {
  canSave,
  favoredMoviesIds,
  toggleFavorite
} = useAuthProfileFavoriteMovie()

usePoiskKionSharedCinemaMeta(movieComputed)
useSharedPageIndexing('index, follow')
</script>

<template>
  <main
    class="w-without-scrollbar relative isolate min-h-screen overflow-hidden bg-gray-950 pb-20"
    :class="HEADER_PADDING_CLASSES"
  >
    <SharedVisualSpot
      v-animate
      bg-class="bg-cyan-400/30"
      size-class="size-100"
      blur-class="blur-[120px]"
      class="pointer-events-none absolute -right-52 -z-10 top-24"
    />

    <SharedVisualSpot
      v-animate
      bg-class="bg-indigo-500/20"
      size-class="size-80"
      blur-class="blur-[120px]"
      class="pointer-events-none absolute -left-52 top-1/2 -z-10"
    />

    <div class="container py-10">
      <NuxtImg
        v-if="!loading && backdropUrl"
        :src="backdropUrl"
        :alt="`Задний фон страницы - тематика ${movieName}`"
        width="1600"
        height="900"
        sizes="1600px"
        preset="q80"
        class="pointer-events-none absolute inset-0 h-200 size-full object-cover opacity-20 blur-xl max-lg:hidden"
      />

      <CinemaSharedHeading
        v-if="loading || movie"
        :movie
        :loading
        :can-save
        :is-favored="!loading && favoredMoviesIds.includes(movie.id!)"
        @toggle-favorite="toggleFavorite(movie.id!)"
      />

      <div v-else-if="error" class="container py-24 text-center">
        <h1 class="text-3xl font-bold text-white">
          Не удалось загрузить источник
        </h1>

        <p class="mt-3 text-gray-400">
          Попробуйте обновить страницу позже.
        </p>

        <NuxtLink :to="MOVIES_PATH" class="mt-6 inline-block text-cyan-300 hover:text-cyan-200">
          Вернуться к фильмам
        </NuxtLink>
      </div>
    </div>

    <template v-if="!loading">
      <section
        v-if="ratingList.length"
        v-animate
        class="container py-10 flex flex-col gap-6"
      >
        <CinemaSharedRatings :rating-list />
      </section>

      <section
        v-if="actors?.length"
        v-animate
        class="container py-10"
      >
        <CinemaSharedActors :actors />
      </section>

      <section
        v-if="facts.length"
        v-animate
        class="container pt-10"
      >
        <CinemaSharedFacts v-if="facts.length" :facts />
      </section>
    </template>
  </main>
</template>

