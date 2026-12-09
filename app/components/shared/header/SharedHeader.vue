<script lang="ts" setup>
import { storeToRefs } from 'pinia'
import { useWindowScroll, useWindowSize, watchDebounced } from '@vueuse/core'
import { WATCH_DEBOUNCE_CALLBACK_DEFAULT } from '~/constants/app'
import { PAGES_LIST } from '~/constants/pages'
import { useAuthUser } from '~/composables/auth/user'
import { useAuthCurrentUserProfileStore } from '~/store/auth/current-user-profile'

interface Props {
  canHide?: boolean
}

const props = defineProps<Props>()

const { isLoggedIn } = useAuthUser()
const authCurrentUserProfileStore = useAuthCurrentUserProfileStore()
const { loading: currentProfileLoading } = storeToRefs(authCurrentUserProfileStore)

const menuActive = ref(false)
const searchStr = ref('')

const { width: windowWidth } = useWindowSize()

const { y: scrollY } = useWindowScroll(window)
const isDirectionDown = ref(false)

const canHideByScroll = computed(() => props.canHide && isDirectionDown.value)

const oldScrollPosition = ref(scrollY.value)
watch(scrollY, (newPosition, oldPosition) => {
  if (!props.canHide || oldPosition === 0) {
    return
  }
  isDirectionDown.value = newPosition > oldScrollPosition.value

  oldScrollPosition.value = newPosition
})

function closeMenu() {
  menuActive.value = false
}

watchDebounced(windowWidth, closeMenu, { debounce: WATCH_DEBOUNCE_CALLBACK_DEFAULT })
</script>

<template>
  <header
    class="bg-black transition-transform duration-600 shadow-xl shadow-black/40 w-without-scrollbar"
    :class="{ '-translate-y-100': canHideByScroll }"
  >
    <div class="relative py-4 overflow-hidden">
      <div class="container flex flex-col">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-10">
            <NuxtLink
              v-animate="{ delay: 300, animationName: 'fade-in-left' }"
              to="/"
              aria-label="Перейти на главную страницу"
              @click="closeMenu"
            >
              <SharedLogo />
            </NuxtLink>

            <nav class="max-lg:hidden">
              <SharedHeaderLinks
                v-animate="{ delay: 600, animationName: 'fade-in-left' }"
                :items="PAGES_LIST"
                class="gap-3"
              />
            </nav>
          </div>

          <div class="flex items-center gap-3 z-2">
            <LazySharedInput
              v-if="isLoggedIn"
              v-model="searchStr"
              v-animate="{ delay: 600, animationName: 'fade-in-right' }"
              label="Поиск"
              class="w-100 max-xl:w-80 max-md:w-40 max-sm:hidden"
            />

            <LazySharedHeaderLoginLink
              v-if="!isLoggedIn"
              v-animate="{ delay: 800, animationName: 'fade-in-right' }"
              class="max-lg:hidden"
            />

            <SharedSkeleton v-if="isLoggedIn" :loading="currentProfileLoading">
              <template #skeleton="{ skeletonClass }">
                <div class="size-10 shrink-0 rounded-full" :class="skeletonClass" />
              </template>

              <ProfileAuthOwnerAvatar :distance="10" />
            </SharedSkeleton>

            <div class="hidden max-lg:block">
              <SharedButtonMenu
                v-model:active="menuActive"
                v-animate="{ delay: 500, animationName: 'fade-in-left', disableInteraction: true }"
                :size="25"
                class="size-10 p-1"
              />
            </div>
          </div>

        </div>

        <ClientOnly>
          <LazySharedAccordion
            :active="menuActive"
            :max-height-duration-ms="300"
            wrapper-class="pt-4 gap-4"
            :inert="!menuActive"
            class="z-2 hidden flex-col gap-4 max-lg:flex"
          >
            <SharedHeaderLinks :items="PAGES_LIST" class="gap-4" />

            <LazySharedHeaderLoginLink v-if="!isLoggedIn" />
          </LazySharedAccordion>
        </ClientOnly>
      </div>

      <LazySharedVisualSpot
        v-animate="{ delay: 1300 }"
        bg-class="bg-blue-300"
        size-class="size-30"
        blur-class="blur-[100px]"
        class="absolute top-10 -left-10"
      />
      <LazySharedVisualSpot
        v-animate="{ delay: 1300, animationName: 'fade-in-down' }"
        bg-class="bg-red-300"
        size-class="size-30"
        blur-class="blur-[120px]"
        class="absolute -top-10 left-1/2"
      />
    </div>
  </header>
</template>
