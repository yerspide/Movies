<script setup lang="ts">
import type { MovieDto } from '~/types/poiskkino'
import { usePoiskkinoSharedCinemaGetters } from '~/composables/poiskkino/shared/cinema/getters'
import { useSharedGoBack } from '~/composables/shared/go-back'
import { MOVIES_PATH, SERIALS_PATH } from '~/constants/routes'

interface Props {
  movie?: MovieDto | null
  loading?: boolean
  canSave?: boolean
  isFavored?: boolean
}

const props = defineProps<Props>()

interface Emits {
  toggleFavorite: []
}

const emit = defineEmits<Emits>()

const {
  movieName,
  posterUrl,
  worldPremierDataOptions,
  genres,
  ageRating,
  isSeries,
  countries
} = usePoiskkinoSharedCinemaGetters(computed(() => props.movie))

const favoriteOptions = computed(() => {
  if (props.isFavored) {
    return {
      iconName: 'custom:heart',
      buttonText: 'В избранном'
    }
  }

  return {
    iconName: 'custom:heart-outline',
    buttonText: 'Добавить в избранное'
  }
})

const fallbackPath = computed(() => isSeries.value ? SERIALS_PATH : MOVIES_PATH)
const { canGoBack, goBack } = useSharedGoBack(fallbackPath)

const backLinkText = computed(() => {
  if (canGoBack.value) {
    return 'Вернуться назад'
  }

  const cinemaTarget = isSeries.value ? 'к сериалам' : 'к фильмам'

  return `Вернуться ${cinemaTarget}`
})
</script>

<template>
  <div class="grid items-start gap-14 grid-cols-[300px_1fr] max-md:gap-9 max-lg:grid-cols-1">
    <SharedSkeleton :loading>
      <template #skeleton="{ skeletonClass }">
        <div class="flex flex-col gap-5">
          <div class="rounded-full w-1/2 h-5 mt-1" :class="skeletonClass" />
          <div class="w-75 h-112.5 mx-auto rounded-3xl" :class="skeletonClass" />
        </div>

        <div class="flex flex-col gap-4">
          <div class="h-5 mt-1 w-28 rounded-full" :class="skeletonClass" />
          <div class="h-10 max-w-xl rounded-full" :class="skeletonClass" />
          <div class="h-5 max-w-sm rounded-full" :class="skeletonClass" />
          <div class="h-40 rounded-2xl" :class="skeletonClass" />
        </div>
      </template>

      <template #default>
        <div class="flex flex-col gap-5">
          <SharedButton
            theme="link"
            custom-icon-name="custom:arrow-left"
            @click="goBack"
          >
            {{ backLinkText }}
          </SharedButton>

          <CinemaSharedPoster
            :src="posterUrl"
            :movie-name
            :rating="movie?.rating"
            class="mx-auto w-full max-w-75"
            can-show-image-in-modal
          />
        </div>

        <div class="min-w-0 pt-2">
          <p class="text-sm font-semibold uppercase tracking-widest text-cyan-300">
            {{ isSeries ? 'Сериал' : 'Фильм' }}
            <span v-if="movie?.year"> · {{ movie.year }}</span>
          </p>

          <h1 class="mt-3 text-4xl word-break font-bold tracking-tight text-white sm:text-5xl">
            {{ movieName }}
          </h1>

          <p v-if="movie?.alternativeName" class="mt-2 word-break text-lg text-gray-400">
            {{ movie.alternativeName }}
          </p>

          <div v-if="genres?.length" class="mt-5 flex flex-wrap gap-2">
            <CinemaSharedUiGenre v-for="genre in genres" :key="genre.id ?? genre.name">
              {{ genre.name }}
            </CinemaSharedUiGenre>
          </div>

          <SharedButton
            v-if="canSave"
            v-animate="{ animationName: 'fade-in-right' }"
            theme="outline"
            class="mt-5 p-3 rounded-xl"
            :custom-icon-name="favoriteOptions.iconName"
            @click="emit('toggleFavorite')"
          >
            {{ favoriteOptions.buttonText }}
          </SharedButton>

          <blockquote
            v-if="movie?.slogan"
            class="mt-6 border-l-2 border-cyan-300/60 pl-4 text-lg italic text-gray-300"
          >
            «{{ movie.slogan }}»
          </blockquote>

          <div class="mt-7 rounded-2xl border border-white/10 bg-gray-950/60 p-5 sm:p-6">
            <h2 class="text-xs font-semibold uppercase tracking-widest text-gray-500">
              О фильме
            </h2>

            <p v-if="movie?.description || movie?.shortDescription" class="mt-3 whitespace-pre-line leading-7 text-gray-200">
              {{ movie.description || movie.shortDescription }}
            </p>

            <p v-else class="mt-3 leading-7 text-gray-500">
              Подробное описание пока не добавлено.
            </p>
          </div>

          <dl class="mt-4 grid gap-3 sm:grid-cols-2">
            <CinemaSharedHeadingDetail v-if="movie?.movieLength">
              <template #head>
                Продолжительность
              </template>

              <template #body>
                <p>{{ movie.movieLength }} мин</p>
              </template>
            </CinemaSharedHeadingDetail>

            <CinemaSharedHeadingDetail v-if="ageRating">
              <template #head>
                Возрастной рейтинг
              </template>

              <template #body>
                <p>{{ ageRating }}</p>
              </template>
            </CinemaSharedHeadingDetail>

            <CinemaSharedHeadingDetail v-if="countries.length">
              <template #head>
                Страна
              </template>

              <template #body>
                <p>{{ countries }}</p>
              </template>
            </CinemaSharedHeadingDetail>

            <CinemaSharedHeadingDetail v-if="worldPremierDataOptions">
              <template #head>
                Премьера
              </template>

              <template #body>
                <time :datetime="worldPremierDataOptions.attr">
                  {{ worldPremierDataOptions.value }}
                </time>
              </template>
            </CinemaSharedHeadingDetail>
          </dl>
        </div>
      </template>
    </SharedSkeleton>
  </div>
</template>
