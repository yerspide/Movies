<script setup lang="ts">
import { MOVIE_CARD_GENRES_MAX } from '~/constants/poiskkino'
import type { MovieDto, MovieSearchDto } from '~/types/poiskkino'
import { getMovieName } from '~/utils/movie'
import { CINEMA_PATH } from '~/constants/routes'

type CommonMovieDto = (MovieDto | MovieSearchDto)

interface Props {
  movie?: CommonMovieDto
  canSave?: boolean
  isFavored?: boolean
  loading?: boolean
}

const props = defineProps<Props>()

interface Emits {
  toggleFavorite: []
}

const emit = defineEmits<Emits>()

const genresTruncated = computed(() => props.movie?.genres?.slice(0, MOVIE_CARD_GENRES_MAX))
const movieName = computed(() => props.movie && getMovieName(props.movie))
const posterUrl = computed(() => props.movie?.poster?.url || props.movie?.poster?.previewUrl)

const favoriteOptions = computed(() => {
  if (props.isFavored) {
    return {
      iconName: 'custom:heart',
      tooltipText: 'Удалить из избранного'
    }
  }

  return {
    iconName: 'custom:heart-outline',
    tooltipText: 'Добавить в избранное'
  }
})
</script>

<template>
  <SharedSkeleton :loading>
    <template #skeleton="{ skeletonClass }">
      <div class="overflow-hidden rounded-2xl bg-gray-900">
        <div class="aspect-3/4 bg-gray-800" :class="skeletonClass" />
        <div class="space-y-3 p-4">
          <div class="h-4 w-3/4 rounded bg-gray-800" :class="skeletonClass" />
          <div class="h-3 w-1/2 rounded bg-gray-800" :class="skeletonClass" />
        </div>
      </div>
    </template>

    <SharedLink
      :to="movie?.id ? `${CINEMA_PATH}/${movie?.id}` : undefined"
      class="
        relative group overflow-hidden rounded-2xl border border-white/10
        bg-gray-900/80 transition duration-300 hover:-translate-y-0.5 hover:border-cyan-300/40
      "
    >
      <VTooltip
        v-if="canSave"
        v-animate="{ disableInteraction: true, duration: 200 }"
        placement="top"
        class="absolute top-3 left-3 z-3"
      >
        <template #popper>
          {{ favoriteOptions.tooltipText }}
        </template>

        <SharedButton
          theme="cyan"
          :custom-icon-name="favoriteOptions.iconName"
          :icon-class="{ 'text-red-700': isFavored }"
          class="p-3 shadow-md rounded-sm text-xl"
          @click.stop.prevent="emit('toggleFavorite')"
        />
      </VTooltip>

      <div class="relative aspect-3/4 h-full overflow-hidden bg-gray-800">
        <NuxtImg
          v-if="posterUrl"
          :src="posterUrl"
          width="300"
          height="400"
          sizes="300px"
          :alt="`Обложка фильма ${movieName}`"
          loading="lazy"
          preset="q80"
          class="
            will-change-transform size-full object-cover transition duration-500 group-hover:scale-102
          "
        />

        <div v-else class="flex size-full items-center justify-center text-gray-500">
          Обложка недоступна
        </div>

        <div v-if="posterUrl" class="absolute inset-0 bg-linear-to-t from-gray-950 to-transparent" />

        <LazyCinemaSharedUiRating
          v-if="movie?.rating?.kp"
          :rating="movie?.rating.kp"
          class="absolute right-3 top-3"
        />

        <div class="flex flex-col gap-3 absolute inset-x-0 bottom-0 p-4">
          <div class="flex flex-col">
            <p class="mb-2 flex flex-wrap gap-1.5">
              <CinemaSharedUiGenre
                v-for="genre in genresTruncated"
                :key="genre.id ?? genre.name"
              >
                {{ genre.name }}
              </CinemaSharedUiGenre>
            </p>

            <h3
              :title="movieName"
              class="text-lg font-semibold leading-snug text-white line-clamp-4 max-xl:text-base"
            >
              {{ movieName }}
            </h3>

            <p class="mt-1 flex items-center gap-2 text-sm text-gray-300">
              <time v-if="movie?.year" :datetime="`${movie.year}`">
                {{ movie.year }}
              </time>

              <template v-if="movie?.movieLength">
                <span class="inline-block size-0.5 rounded-full bg-gray-300" />

                <span >{{ movie.movieLength }} мин</span>
              </template>
            </p>
          </div>


          <div class="flex items-center justify-between text-sm text-cyan-300">
            Подробнее

            <Icon
              name="custom:arrow-right"
              class="will-change-transform transition duration-500 group-hover:translate-x-1"
            />
          </div>
        </div>
      </div>
    </SharedLink>
  </SharedSkeleton>
</template>
