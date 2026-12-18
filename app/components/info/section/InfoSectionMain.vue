<script setup lang="ts">
import { LOGIN_PATH, MOVIES_PATH, SERIALS_PATH, PROFILE_PATH } from '~/constants/routes'
import { useAuthUser } from '~/composables/auth/user'

const { isLoggedIn, userBaseInfo } = useAuthUser()

const profilePath = computed(() =>
  userBaseInfo.value?.uid ? `${PROFILE_PATH}/${userBaseInfo.value.uid}`: LOGIN_PATH
)

const CATALOG_LINKS = [
  {
    name: 'Фильмы',
    path: MOVIES_PATH
  },
  {
    name: 'Сериалы',
    path: SERIALS_PATH
  }
]
</script>

<template>
  <div
    class="
      tc-main-info relative isolate min-h-[76vh] overflow-hidden bg-center max-xl:bg-center
      max-md:min-h-auto max-md:bg-right
    "
  >
    <div
      class="
        relative z-2 container flex min-h-[76vh] items-center py-32 max-lg:py-28 max-md:min-h-auto
        max-md:py-24 max-sm:py-16
      "
    >
      <div class="flex max-w-3xl flex-col gap-7 max-md:gap-5 max-sm:text-center">
        <p
          v-animate="{ delay: 300 }"
          class="
            w-fit rounded-full border border-cyan-200/20 bg-cyan-200/5 px-4 py-2
            text-xs font-semibold uppercase tracking-widest text-cyan-200 max-sm:mx-auto
          "
        >
          Ваш проводник в мире кино
        </p>

        <h1 class="text-6xl font-bold text-white max-lg:text-5xl max-md:text-4xl max-sm:text-3xl">
          <span v-animate="{ delay: 300 }">
            Истории, которые<br class="max-sm:hidden" />
            хочется
          </span>

          <span
            v-animate="{ delay: 1300 }"
            class="text-cyan-300"
          >
            найти
          </span>
        </h1>

        <div class="flex max-w-2xl flex-col gap-6">
          <p
            v-animate="{ delay: 600, animationName: 'fade-in-right' }"
            class="text-lg leading-8 text-gray-300 max-md:text-base max-md:leading-7"
          >
            Исследуйте фильмы и&nbsp;сериалы, открывайте новых актёров и&nbsp;режиссёров,
            сравнивайте рейтинги и&nbsp;выбирайте, что посмотреть сегодня.
          </p>

          <div
            v-animate="{ delay: 900, animationName: 'fade-in-right' }"
            class="flex flex-wrap gap-3 max-sm:flex-col"
          >
            <NuxtLink
              :to="MOVIES_PATH"
              class="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-300 px-5 py-3 font-semibold text-gray-950 transition hover:bg-cyan-200 max-sm:w-full"
            >
              Смотреть каталог
              <Icon name="custom:arrow-right" />
            </NuxtLink>

            <NuxtLink
              :to="isLoggedIn ? profilePath : LOGIN_PATH"
              class="
                inline-flex items-center justify-center rounded-xl border border-white/15
                bg-white/5 px-5 py-3 font-semibold text-white transition hover:border-white/30
                hover:bg-white/10 max-sm:w-full
              "
            >
              {{ isLoggedIn ? 'Перейти в профиль' : 'Создать аккаунт' }}
            </NuxtLink>
          </div>

          <nav
            v-animate="{ delay: 1000, animationName: 'fade-in-right' }"
            aria-label="Каталог"
            class="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-400 max-sm:justify-center"
          >
            <NuxtLink
              v-for="(link, idx) in CATALOG_LINKS"
              :key="idx"
              :to="link.path"
              class="transition hover:text-cyan-200"
            >
              {{ link.name }}
            </NuxtLink>
          </nav>
        </div>
      </div>
    </div>

    <div
      class="
        absolute inset-0 -z-10 bg-linear-to-r from-gray-950 via-gray-950/70
        to-gray-950/5 max-md:bg-gray-950/30
      "
    />
  </div>
</template>

<style lang="postcss" scoped>
.tc-main-info {
  background-image: url('/images/main-background.png');
  background-repeat: no-repeat;
  background-size: cover;
}
</style>
