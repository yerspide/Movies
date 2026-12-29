<script setup lang="ts">
import { MOVIE_TYPES_FILTER, MOVIE_RATING_FILTER, SORT_BY_FILTER } from '~/constants/movie-filters'
import type { SortField } from '~/types/poiskkino'
import type { SelectItem } from '~/types/select.d'
import { useScreenBreakpoints } from '~/composables/shared/screen-breakpoints'

interface Props {
  genresOptions: SelectItem<string>[]
  genresLoading?: boolean
  hasChanges?: boolean
}

defineProps<Props>()

const emit = defineEmits<{
  reset: []
  apply: []
}>()

const genre = defineModel<string>('genre', { required: true })
const year = defineModel<string>('year', { required: true })
const rating = defineModel<string>('rating', { required: true })
const type = defineModel<MovieType | ''>('type', { required: true })
const sort = defineModel<SortField>('sort', { required: true })

const { isSm, isMd, isLg } = useScreenBreakpoints()

const popperAutoSize = computed(() => [isSm, isMd, isLg].some(({ value }) => !!value))
</script>

<template>
  <aside
    class="
      flex flex-col gap-6 h-fit rounded-2xl border border-white/10
      bg-gray-900/80 p-5 shadow-xl shadow-black/20
    "
  >
    <div class="flex flex-col justify-between gap-1">
      <p class="text-xs font-semibold uppercase tracking-widest text-cyan-300">
        Подбор
      </p>

      <div class="flex items-center justify-between">
        <h2 class="text-xl font-semibold text-white">
          Фильтры
        </h2>

        <button
          type="button"
          class="
            cursor-pointer text-xs text-gray-400 transition enabled:hover:text-white disabled:cursor-not-allowed
            disabled:opacity-50
          "
          :disabled="!hasChanges"
          @click="emit('reset')"
        >
          Сбросить
        </button>
      </div>
    </div>

    <div class="flex flex-col gap-4">
      <CinemaSharedMenuItemContainer label="Жанр">
        <SharedSkeleton :loading="genresLoading">
          <template #skeleton="{ skeletonClass }">
            <div class="h-11.5 w-full rounded-xl" :class="skeletonClass" />
          </template>

          <SharedSelect
            v-model="genre"
            has-caret
            :options="genresOptions"
            :auto-size="popperAutoSize"
            popper-class="max-lg:w-full"
          />
        </SharedSkeleton>
      </CinemaSharedMenuItemContainer>

      <CinemaSharedMenuItemContainer label="Тип">
        <SharedSelect
          v-model="type"
          has-caret
          :options="MOVIE_TYPES_FILTER"
          :auto-size="popperAutoSize"
          popper-class="max-lg:w-full"
        />
      </CinemaSharedMenuItemContainer>

      <CinemaSharedMenuItemContainer label="Год выпуска">
        <CinemaSharedMenuInputYear
          v-model="year"
          placeholder="Например 2024"
        />
      </CinemaSharedMenuItemContainer>

      <CinemaSharedMenuItemContainer label="Рейтинг ПоискКино от">
        <SharedSelect
          v-model="rating"
          has-caret
          :options="MOVIE_RATING_FILTER"
          :auto-size="popperAutoSize"
          popper-class="max-lg:w-full"
        />
      </CinemaSharedMenuItemContainer>

      <CinemaSharedMenuItemContainer label="Сортировка по">
        <SharedSelect
          v-model="sort"
          has-caret
          :options="SORT_BY_FILTER"
          :auto-size="popperAutoSize"
          popper-class="max-lg:w-full"
        />
      </CinemaSharedMenuItemContainer>

      <SharedButton
        theme="blue"
        class="p-1.5 justify-center rounded-md text-sm"
        :disabled="!hasChanges"
        @click="emit('apply')"
      >
        {{ hasChanges ? 'Поиск' : 'Нет изменений' }}
      </SharedButton>
    </div>
  </aside>
</template>
