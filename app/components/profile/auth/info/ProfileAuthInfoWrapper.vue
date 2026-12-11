<script setup lang="ts">
import type { Profile } from '~~/shared/types/user'
import { useAuthProfileGetters } from '~/composables/auth/profile/getters'

interface Props {
  profile: Profile | null
  isOwner?: boolean
  loading?: boolean
}

const props = defineProps<Props>()

const { userFullname, avatarAlt, dateOfCreateOptions } = useAuthProfileGetters(computed(() => props.profile))
</script>

<template>
  <div class="flex gap-10 max-lg:flex-col max-lg:items-center">
    <ProfileSharedAvatar
      :avatar-url="profile?.avatarUrl"
      :alt="avatarAlt"
      width="312"
      height="312"
      avatar-sizes="312px"
      icon-class-size="text-8xl"
      size-class="size-72"
      :loading
      rounded-class="rounded-2xl"
    />

    <div class="flex flex-col gap-10 grow min-w-0 max-lg:self-stretch max-lg:gap-5">
      <SharedSkeleton :loading>
        <template #skeleton="{ skeletonClass }">
          <div class="rounded-full w-2/3 h-9 max-lg:h-8" :class="skeletonClass" />
        </template>

        <h1 class="flex items-end gap-3 text-3xl font-semibold max-w-full max-lg:text-2xl">
          <span class="truncate" :title="userFullname">
            {{ userFullname }}
          </span>
          <span v-if="isOwner" class="text-2xl font-medium">
            (Вы)
          </span>
        </h1>
      </SharedSkeleton>

      <SharedSkeleton :loading class="rounded-full">
        <template #skeleton="{ skeletonClass }">
          <div class="flex flex-col gap-1.5 mt-0.5">
            <div class="h-4 w-40" :class="skeletonClass" />

            <div class="h-5 w-1/4" :class="skeletonClass" />
            <div class="h-5 w-1/4" :class="skeletonClass" />

            <div class="flex flex-col gap-1.5 mt-3">
              <div v-for="i in 3" :key="i" class="h-4 w-full" :class="skeletonClass" />
              <div class="h-4 w-1/2" :class="skeletonClass" />
            </div>
          </div>
        </template>

        <template #default>
          <article class="flex flex-col gap-0.5">
            <span class="text-sm">
              Основная информация
            </span>

            <p v-if="dateOfCreateOptions">
              Дата регистрации: <time :datetime="dateOfCreateOptions.attr">
                {{ dateOfCreateOptions.value }}
              </time>
            </p>

            <p v-if="profile?.email">
              Почта: {{ profile.email }}
            </p>

            <p v-if="profile?.about" class="flex flex-col gap-2 mt-3 max-w-200 leading-5">
              О себе:
              <span class="block word-break white-space-pre-wrap text-sm">
                {{ profile.about }}
              </span>
            </p>
          </article>
        </template>
      </SharedSkeleton>
    </div>
  </div>
</template>
