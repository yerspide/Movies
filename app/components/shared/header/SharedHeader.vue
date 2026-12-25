<script lang="ts" setup>
import { useWindowScroll, useWindowSize, watchDebounced } from '@vueuse/core'
import { storeToRefs } from 'pinia'
import { useAuthUser } from '~/composables/auth/user'
import { useSharedModal } from '~/composables/shared/modal'
import { WATCH_DEBOUNCE_CALLBACK_DEFAULT } from '~/constants/app'
import { MOVIES_PAGES_LIST } from '~/constants/pages'
import { ROOT_PATH } from '~/constants/routes'
import { useAuthCurrentUserProfileStore } from '~/store/auth/current-user-profile'

interface Props {
  canHide?: boolean
}

const props = defineProps<Props>()

const route = useRoute()

const { isLoggedIn, userBaseInfo } = useAuthUser()
const authCurrentUserProfileStore = useAuthCurrentUserProfileStore()
const { loading: currentProfileLoading } = storeToRefs(authCurrentUserProfileStore)

const menuActive = ref(false)

const {
  active: searchDialogActive,
  open: openSearchDialog,
  close: closeSearchDialog
} = useSharedModal()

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

function onOpenSearchModal() {
  closeMenu()
  openSearchDialog()
}

watchDebounced(windowWidth, closeMenu, { debounce: WATCH_DEBOUNCE_CALLBACK_DEFAULT })

watch(route, () => {
  menuActive.value = false
  closeSearchDialog()
})

defineOptions({
  inheritAttrs: false
})
</script>

<template>
  <header
    v-bind="$attrs"
    class="
      w-without-scrollbar border-b border-white/10 bg-gray-950 shadow-lg
      shadow-black/20 transition-transform duration-500 will-change-transform
    "
    :class="{
      '-translate-y-100': canHideByScroll,
      'rounded-b-xl': menuActive
    }"
  >
    <div class="relative  overflow-hidden">
      <div class="container relative flex flex-col">
        <div class="flex min-h-20 items-center justify-between gap-6 max-md:min-h-16 max-sm:gap-3">
          <div class="flex min-w-0 items-center gap-8 max-xl:gap-5">
            <NuxtLink
              :to="ROOT_PATH"
              aria-label="На главную страницу"
              class="shrink-0 rounded-xl transition-opacity"
              :class="{ 'hover:opacity-80': route.path !== ROOT_PATH }"
              active-class="cursor-default"
              @click="closeMenu"
            >
              <SharedLogo />
            </NuxtLink>

            <nav
              v-animate="{ animationName: 'fade-in-right' }"
              aria-label="Главная навигация"
              class="rounded-full border border-white/10 bg-white/5 p-1 max-lg:hidden"
            >
              <SharedHeaderLinks :items="MOVIES_PAGES_LIST" />
            </nav>
          </div>

          <div class="z-2 flex shrink-0 items-center gap-3 max-sm:gap-2">
            <LazySharedButton
              v-if="isLoggedIn"
              type="button"
              theme="outline"
              custom-icon-name="custom:magnify"
              icon-class="text-cyan-200"
              class="p-2 rounded-xl max-sm:px-1.5"
              @click="onOpenSearchModal"
            >
              Поиск <span class="max-sm:hidden">по людям</span>
            </LazySharedButton>

            <LazySharedHeaderLoginLink
              v-if="!isLoggedIn"
              v-animate="{ animationName: 'fade-in-left' }"
              class="max-lg:hidden"
            />

            <SharedSkeleton v-if="isLoggedIn" :loading="currentProfileLoading">
              <template #skeleton="{ skeletonClass }">
                <div class="size-10 shrink-0 rounded-full" :class="skeletonClass" />
              </template>

              <ProfileAuthOwnerAvatar :distance="10" />
            </SharedSkeleton>

            <div class="hidden max-lg:block">
              <SharedButtonMenu v-model:active="menuActive" :size="22" />
            </div>
          </div>

        </div>

        <ClientOnly>
          <LazySharedAccordion
            :active="menuActive"
            :height-duration-ms="250"
            :opacity-duration-ms="200"
            wrapper-class="gap-3 border-t border-white/10 py-4"
            :inert="!menuActive"
            class="z-2 hidden flex-col max-lg:flex"
          >
            <nav aria-label="Мобильная навигация">
              <SharedHeaderLinks :items="MOVIES_PAGES_LIST" />
            </nav>

            <LazySharedHeaderLoginLink v-if="!isLoggedIn" class="max-lg:w-full" />
          </LazySharedAccordion>
        </ClientOnly>
      </div>

      <SharedVisualSpot
        bg-class="bg-cyan-300"
        size-class="size-24"
        blur-class="blur-[90px]"
        class="pointer-events-none absolute -left-10 top-0 opacity-30"
      />

      <SharedVisualSpot
        bg-class="bg-violet-300"
        size-class="size-24"
        blur-class="blur-[100px]"
        class="pointer-events-none absolute -right-10 -top-8 opacity-20"
      />
    </div>
  </header>

  <SharedModalPeopleSearch
    v-model:active="searchDialogActive"
    :owner-uid="userBaseInfo?.uid"
  />
</template>
