<script setup lang="ts">
import { getUserAvatarAlt, getUserFullname } from '~/utils/user'
import type { Profile } from '~~/shared/types/user'
import { getDatetimeAttr, getOnlyDate } from '~/utils/date'

interface Props {
  profile: Profile | null
  isOwner?: boolean
  loading?: boolean
}

const props = defineProps<Props>()

const userFullname = computed(() => props.profile ? getUserFullname(props.profile) : '')
const avatarAlt = computed(() => props.profile ? getUserAvatarAlt(props.profile) : '')

const dateOfCreateOptions = computed(() => {
  const date = props.profile?.created_at

  if (date) {
    return {
      attr: getDatetimeAttr(date),
      value: getOnlyDate(date)
    }
  }

  return null
})
</script>

<template>
  <div class="flex gap-10">
    <ProfileSharedAvatar
      :avatar-url="profile?.avatarUrl"
      :alt="avatarAlt"
      :can-edit="isOwner"
      width="312"
      height="312"
      avatar-sizes="312px"
      size-class="size-72"
      :loading
      rounded-class="rounded-2xl"
      edit-button-class="size-10 text-2xl rounded-sm absolute bottom-5 right-5"
    />

    <div class="flex flex-col gap-10 grow min-w-0">
      <SharedSkeleton :loading>
        <template #skeleton="{ skeletonClass }">
          <div class="rounded-full w-2/3 h-9" :class="skeletonClass" />
        </template>

        <h1 class="flex items-end gap-3 text-3xl font-semibold max-w-full">
          <span class="truncate" :title="userFullname">
            {{ userFullname }}
          </span>
          <span class="text-2xl font-medium">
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

            <p v-if="profile?.about" class="mt-3 word-break max-w-200 leading-5">
              О себе: {{ profile.about }}
            </p>
          </article>
        </template>
      </SharedSkeleton>
    </div>
  </div>
</template>
