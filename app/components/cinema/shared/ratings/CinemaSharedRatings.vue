<script setup lang="ts">
import type { MovieRatingItem } from '~/types/movie'

interface Props {
  ratingList: MovieRatingItem[]
}

defineProps<Props>()
</script>

<template>
   <div class="flex flex-col gap-2">
    <p class="text-xs font-semibold uppercase tracking-widest text-cyan-300">
      Мнение зрителей
    </p>

    <h2 class="text-3xl font-bold text-white">
      Рейтинги
    </h2>
  </div>

  <div class="grid gap-3 grid-cols-3 max-lg:grid-cols-2 max-md:grid-cols-1">
    <CinemaSharedRatingsCard
      v-for="(item, idx) in ratingList"
      :key="item.id"
      v-animate="{ duration: 2500, delay: 500 * (idx + 1) }"
      class="rounded-2xl"
      :item
    />
  </div>
</template>
