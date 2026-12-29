<script setup lang="ts">
import { useAuthProfileGetters } from '~/composables/auth/profile/getters'
import { MOVIES_PATH, PROFILE_SETTINGS_PATH, SERIALS_PATH } from '~/constants/routes'
import type { Profile } from '~~/shared/types/user'

interface Props {
  profile: Profile | null
  isOwner?: boolean
  loading?: boolean
}

const props = defineProps<Props>()

const { userFullname, avatarAlt, dateOfCreateOptions } = useAuthProfileGetters(computed(() => props.profile))
</script>

<template>
  <div class="flex flex-col gap-6">
    <div
      class="
        relative overflow-hidden rounded-3xl border border-white/10 bg-gray-900/80 p-7 shadow-2xl
        shadow-black/20 max-sm:p-5
      "
    >
      <div
        class="
          relative flex items-center gap-8 max-lg:flex-col max-lg:items-center max-lg:text-center max-sm:gap-5
        "
      >
        <div class="shrink-0 rounded-3xl border border-white/10 p-2">
          <ProfileSharedAvatar
            :avatar-url="profile?.avatarUrl"
            :alt="avatarAlt"
            width="220"
            height="220"
            avatar-sizes="220px"
            icon-class="text-7xl"
            size-class="size-52 max-sm:size-40"
            :loading
            rounded-class="rounded-2xl"
            can-show-image-in-modal
          />
        </div>

        <div class="min-w-0 grow">
          <SharedSkeleton :loading>
            <template #skeleton="{ skeletonClass }">
              <div class="mb-3 h-5 w-30 rounded-full max-lg:mx-auto" :class="skeletonClass" />
            </template>

            <p class="mb-3 text-xs font-semibold uppercase tracking-widest text-cyan-300">
              {{ isOwner ? 'Ваш профиль' : 'Профиль пользователя' }}
            </p>
          </SharedSkeleton>

          <SharedSkeleton :loading>
            <template #skeleton="{ skeletonClass }">
              <div
                class="mb-4 h-10 w-2/3 rounded-full max-lg:mx-auto max-lg:h-8 max-md:w-full"
                :class="skeletonClass"
              />
            </template>

            <h1 class="word-break text-4xl font-bold tracking-tight text-white max-lg:text-3xl max-sm:text-2xl">
              {{ userFullname }}
            </h1>
          </SharedSkeleton>

          <div class="mt-5 flex flex-wrap gap-2 max-lg:justify-center text-sm text-gray-300">
            <SharedSkeleton :loading class="rounded-full">
              <template #skeleton="{ skeletonClass }">
                <div v-for="i in 2" :key="i" class="w-35 h-8.5" :class="skeletonClass" />
              </template>

              <template #default>
                <ProfileSharedLabel
                  v-if="dateOfCreateOptions"
                >
                  <Icon name="custom:star" class="text-cyan-300" />
                  На сайте с
                  <time :datetime="dateOfCreateOptions.attr">
                    {{ dateOfCreateOptions.value }}
                  </time>
                </ProfileSharedLabel>

                <ProfileSharedLabel
                  v-if="isOwner && profile?.email"
                  class="max-w-full flex"
                >
                  <span class="truncate">@ {{ profile.email }}</span>
                </ProfileSharedLabel>
              </template>
            </SharedSkeleton>
          </div>

          <SharedSkeleton :loading class="rounded-xl">
            <template #skeleton="{ skeletonClass }">
              <div class="mt-6 flex flex-wrap gap-3 max-lg:justify-center">
                <div v-for="i in 3" :key="i" class="h-10 w-47 max-sm:w-36" :class="skeletonClass" />
              </div>
            </template>

            <template #default>
              <div v-if="isOwner" class="mt-6 flex flex-wrap gap-3 max-lg:justify-center">
                <NuxtLink :to="PROFILE_SETTINGS_PATH">
                  <SharedButton
                    theme="cyan"
                    tabindex="-1"
                    class="rounded-xl px-4 py-2.5 text-sm font-semibold"
                    custom-icon-name="custom:settings"
                  >
                    Изменить профиль
                  </SharedButton>
                </NuxtLink>

                <NuxtLink :to="MOVIES_PATH">
                  <SharedButton
                    theme="gray"
                    tabindex="-1"
                    class="rounded-xl px-4 py-2.5 text-sm font-semibold"
                    custom-icon-name="custom:search"
                  >
                    Найти фильм
                  </SharedButton>
                </NuxtLink>

                <NuxtLink :to="SERIALS_PATH">
                   <SharedButton
                    theme="gray"
                    tabindex="-1"
                    class="rounded-xl px-4 py-2.5 text-sm font-semibold"
                    custom-icon-name="custom:search"
                  >
                    Найти сериал
                  </SharedButton>
                </NuxtLink>
              </div>

              <p v-else class="mt-6 text-sm text-gray-400">
                Здесь можно познакомиться с&nbsp;пользователем и&nbsp;узнать о&nbsp;его интересах.
              </p>
            </template>
          </SharedSkeleton>
        </div>
      </div>
    </div>

    <div class="grid gap-6 grid-cols-6 max-lg:grid-cols-1">
      <ProfileAuthInfoAbout
        :about="profile?.about"
        :is-owner
        :loading
        class="col-span-4 max-lg:col-span-1"
      />

      <aside class="flex flex-col gap-6 col-span-2 max-lg:col-span-1">
        <ProfileAuthInfoNotice :loading :is-owner />

        <LazyProfileAuthInfoDateOfCreate
          v-if="loading || dateOfCreateOptions"
          :loading
          :date-of-create-options
        />
      </aside>
    </div>
  </div>
</template>
