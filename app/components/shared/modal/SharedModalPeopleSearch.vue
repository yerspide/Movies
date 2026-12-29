<script setup lang="ts">
import { PROFILE_PATH } from '~/constants/routes'
import { getUserFullname } from '~/utils/user'
import { useSharedHeaderPeopleSearch } from '~/composables/shared/header/people-search'

interface Props {
  ownerUid?: string
}

defineProps<Props>()

const emit = defineEmits<{
  close: []
}>()

const searchStr = ref('')

const {
  profiles,
  hasMore,
  isLoading,
  isLoadingMore,
  hasError,
  loadMore: loadMoreProfiles
} = useSharedHeaderPeopleSearch(searchStr)

const resultsContainer = ref<HTMLElement>()
const loadMoreTrigger = ref<HTMLElement>()

const canLoadByIntersect = computed(() => hasMore.value && !isLoading.value && !isLoadingMore.value)

useIntersectionObserver(loadMoreTrigger, ([entry]) => {
    if (entry?.isIntersecting && canLoadByIntersect.value) {
      loadMoreProfiles()
    }
  },
  { root: resultsContainer }
)
</script>

<template>
  <SharedModalMain
    title="Поиск по людям"
    window-class="max-w-xl"
    @close="emit('close')"
  >
    <div class="p-4">
      <LazySharedInput
        v-model.trim="searchStr"
        label="Имя и фамилия"
        autocomplete="off"
        :max-length="Length.MAX"
      >
        <template #icon>
          <Icon name="custom:magnify" class="text-gray-400" />
        </template>
      </LazySharedInput>
    </div>

     <div
      ref="resultsContainer"
      class="max-h-96 overflow-y-auto overscroll-contain p-2"
    >
      <p
        v-if="searchStr.trim().length < Length.TEXT"
        class="px-3 py-5 text-center text-sm text-gray-400"
      >
        Введите не&nbsp;менее двух символов
      </p>

      <div
        v-else-if="hasError"
        class="rounded-xl border border-red-400/20 bg-red-400/5 p-4 text-sm text-red-200"
      >
        <p>
          Произошла ошибка, попробуйте изменить Ваш запрос или повторите попытку позднее
        </p>
      </div>

      <template v-else>
        <p
          v-if="isLoading && !profiles.length"
          class="px-3 py-5 text-center text-sm text-gray-300"
        >
          Ищем людей…
        </p>

        <p
          v-else-if="!profiles.length"
          class="px-3 py-5 text-center text-sm text-gray-400"
        >
          Ничего не&nbsp;найдено
        </p>

        <div v-else class="flex flex-col gap-1">
          <NuxtLink
            v-for="profile in profiles"
            :key="profile.uid"
            :to="`${PROFILE_PATH}/${profile.uid}`"
            class="flex items-center gap-3 rounded-xl px-3 py-2 transition hover:bg-white/8"
            :class="{
              'bg-cyan-300/10 text-cyan-100': ownerUid === profile.uid,
            }"
          >
            <ProfileSharedAvatar
              :avatar-url="profile.avatarUrl"
              width="40"
              height="40"
              avatar-sizes="40px"
              rounded-class="rounded-full"
              size-class="size-10"
              :alt="`Фотография пользователя ${getUserFullname(profile)}`"
            />

            <span class="min-w-0 flex-1 truncate font-medium">
              {{ getUserFullname(profile) }}
            </span>

            <span
              v-if="profile.uid === ownerUid"
              class="shrink-0 text-xs text-cyan-300"
            >
              Это вы
            </span>
          </NuxtLink>
        </div>

        <div
          v-if="hasMore && profiles.length"
          ref="loadMoreTrigger"
          class="h-1"
        />
      </template>
    </div>
  </SharedModalMain>
</template>
