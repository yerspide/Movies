<script setup lang="ts">
import type { MovieDto } from '~/types/poiskkino'

interface Props {
  actors: MovieDto['persons']
}

defineProps<Props>()
</script>

<template>
  <div class="flex flex-col gap-6">
    <div class="flex flex-col gap-2">
      <p class="text-xs font-semibold uppercase tracking-widest text-cyan-300">
        В главных ролях
      </p>

      <h2 class="mt-2 text-3xl font-bold text-white">
        Актёры
      </h2>
    </div>

    <div class="grid grid-cols-5 gap-3 max-lg:grid-cols-3 max-md:grid-cols-2">
      <div
        v-for="actor in actors"
        :key="actor.id"
        v-animate="{ duration: 2000 }"
      >
        <CinemaSharedActorsPersonCard
          :actor
          class="rounded-2xl"
        />
      </div>
    </div>
  </div>
</template>
