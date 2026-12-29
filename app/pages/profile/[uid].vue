<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useAuthUser } from '~/composables/auth/user'
import { useSharedPageIndexing } from '~/composables/shared/page-indexing'
import { SHORT_TITLE } from '~/constants/app'
import { HEADER_PADDING_CLASSES } from '~/constants/classes'
import { useAuthUserProfileStore } from '~/store/auth/user-profile'
import { useAuthCurrentUserProfileStore } from '~/store/auth/current-user-profile'
import { useAuthProfileGetters } from '~/composables/auth/profile/getters'
import { useAuthFavoriteMoviesStore } from '~/store/auth/favorite-movies'
import { usePoiskkinoFetch } from '~/composables/poiskkino/fetch'
import { MOVIES_PAGES_LIST } from '~/constants/pages'

definePageMeta({
  layout: 'main',
  middleware: 'check-authorization'
})

const { userBaseInfo } = useAuthUser()

const route = useRoute()
const routeUid = computed(() => route.params.uid as string)

const isOwner = computed(() => userBaseInfo.value?.uid === routeUid.value)

const authUserProfileStore = useAuthUserProfileStore()
const { loading: loadingProfile, profile } = storeToRefs(authUserProfileStore)
const { fetchProfileByUid } = authUserProfileStore

const authCurrentUserProfileStore = useAuthCurrentUserProfileStore()
const { profile: profileOwner, loading: loadingProfileOwner } = storeToRefs(authCurrentUserProfileStore)
const { fetchProfile: fetchProfileOwner, removeFavoredMovieById } = authCurrentUserProfileStore

const authFavoriteMoviesStore = useAuthFavoriteMoviesStore()
const {
  movies: favoredMovies,
  isLoading: isFavoredMoviesLoading,
  isLoadingError: isFavoredMoviesLoadingError
} = storeToRefs(authFavoriteMoviesStore)
const {
  loadFavoriteMoviesByIds,
  removeLocallyFavoriteMovieById,
  $reset: resetFavoredMovies
} = authFavoriteMoviesStore


async function onToggleFavoriteMovie(id: number) {
  removeFavoredMovieById(id, () => removeLocallyFavoriteMovieById(id))
}

const loading = computed(() => loadingProfile.value || loadingProfileOwner.value)

const { userFullname } = useAuthProfileGetters(computed(() => profile.value))

await useLazyAsyncData(`profile-${routeUid.value}`, async () => {
  // В случае первого захода в профиль после авторизации плагин 02.fetch-profile-current не сможет
  // подгрузить профиль текущего юзера. Подгружаем его вручную
  if (!profileOwner.value) {
    await fetchProfileOwner()
  }

  await fetchProfileByUid(routeUid.value)

  return true
})

await usePoiskkinoFetch(`favored-movies-${routeUid.value}`, async () => {
  if (profile.value?.favoriteMovieIds?.length) {
    await loadFavoriteMoviesByIds(profile.value.favoriteMovieIds)
  } else {
    // Если зашли на профиль нового пользователя у которого нет подборок сбрасываем все состояние
    // чтобы не иметь подборки предыдущего пользователя
    resetFavoredMovies()
  }

  return true
}, {
  watch: [profile],
  lazy: true,
})


useHead({
  title: `${SHORT_TITLE} - профиль пользователя ${userFullname.value}`,
})
useSharedPageIndexing('noindex, nofollow')
</script>

<template>
  <div
    class="
      w-without-scrollbar flex flex-col relative min-h-screen overflow-hidden bg-gray-950 text-gray-100
      pb-12
    "
    :class="HEADER_PADDING_CLASSES"
  >
    <div class="relative z-2">
      <section class="container pt-12 max-sm:py-8">
        <ProfileAuthInfoWrapper
          class="pt-4"
          :loading
          :profile="profile"
          :is-owner
        />
      </section>

      <section
        v-if="profile?.favoriteMovieIds?.length || isOwner"
        class="container pt-12"
      >
         <LazySharedPageHead class="mb-9 max-w-2xl">
          <template #eyebrow>
            Подборки
          </template>

          <template #title>
            <template v-if="isOwner">
              Ваши сохраненные подборки
            </template>

            <template v-else>
              Сохранные фильмы/сериалы
            </template>
          </template>

          <template #description>
            <template v-if="isOwner">
              Добавляйте новые фильмы или сериалы в&nbsp;сохраненные подборки
              чтобы вернуться к&nbsp;ним в&nbsp;любой момент
            </template>

            <template v-else>
              Сохраненные подборки пользователя
              <span class="font-bold text-xl word-break">
                {{ userFullname }}
              </span>
            </template>
          </template>
        </LazySharedPageHead>

        <div
          v-if="isFavoredMoviesLoading"
          class="grid grid-cols-4 gap-4 max-xl:grid-cols-3 max-md:grid-cols-2 max-sm:grid-cols-1"
        >
          <!-- Показываем скелетон по количеству доступных айди фильмов -->
          <CinemaSharedCard
            v-for="movieId in profile?.favoriteMovieIds"
            :key="movieId"
            loading
          />
        </div>

        <div
          v-else-if="isFavoredMoviesLoadingError"
          class="rounded-2xl border border-red-400/20 bg-red-400/5 p-6 text-red-200"
        >
          <h3 class="font-semibold">
            Не удалось загрузить сохранённые фильмы
          </h3>
          <p class="mt-2 text-sm text-red-200/80">
            Попробуйте повторить попытку позднее.
          </p>
        </div>

        <div
          v-else-if="favoredMovies?.length"
          class="grid grid-cols-4 gap-4 max-xl:grid-cols-3 max-md:grid-cols-2 max-sm:grid-cols-1"
        >
          <CinemaSharedCard
            v-for="movie in favoredMovies"
            :key="movie.id!"
            :movie
            :can-save="isOwner"
            is-favored
            @toggle-favorite="onToggleFavoriteMovie(movie.id!)"
          />
        </div>

        <div
          v-else
          class="flex flex-col gap-3 rounded-2xl border border-gray-700/30 bg-gray-700/5 p-6"
        >
          <h3 class="font-semibold text-2xl">
            Здесь пока ничего нет
          </h3>

          <div class="flex flex-col gap-1">
            <p>
              Вы можете добавить свои любимые фильмы и сериалы на страницах:
            </p>

            <p>
              <span
                v-for="page in MOVIES_PAGES_LIST"
                :key="page.id"
              >
                <NuxtLink
                  :to="page.path"
                  class="
                    text-cyan-300 underline decoration-cyan-300/40 underline-offset-2
                    transition hover:text-cyan-200
                  "
                >
                  {{ page.name }}
                </NuxtLink>

                <span>,
                </span>
              </span>
              а&nbsp;так же со&nbsp;страницы конкретного фильма
            </p>
          </div>
        </div>
      </section>
    </div>

    <ClientOnly>
      <SharedPageSpotsDecorate />
    </ClientOnly>
  </div>
</template>
