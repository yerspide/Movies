<script setup lang="ts">
import { getFormattedVotes, getMovieRatingShorten } from '~/utils/movie'
import type { MovieRatingItem } from '~/types/movie'

interface Props {
  item: MovieRatingItem
}

const props = defineProps<Props>()

const votesText = computed(() => getFormattedVotes(props.item.votes))
const progressWidth = computed(() => `${Math.min(Math.max((props.item.rating ?? 0) * 10, 0), 100)}%`)
</script>

<template>
  <article class="border border-white/10 bg-gray-900/70 p-5">
    <p class="text-sm text-gray-400">
      {{ item.label }}
    </p>

    <p v-if="item.rating" class="mt-2 flex items-baseline gap-2">
      <span class="text-3xl font-bold text-white">
        {{ getMovieRatingShorten(item.rating) }}
      </span>
      <span class="text-sm text-gray-500">/ 10</span>
    </p>

    <p v-if="votesText" class="mt-2 text-xs text-gray-500">
      {{ votesText }} голосов
    </p>

    <div class="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
      <div
        class="h-full rounded-full bg-linear-to-r from-cyan-400 to-blue-500"
        :style="{ width: progressWidth }"
      />
    </div>
  </article>
</template>
