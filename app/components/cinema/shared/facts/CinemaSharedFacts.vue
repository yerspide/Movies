<script setup lang="ts">
import type { MovieDto } from '~/types/poiskkino'

interface Props {
  facts: NonNullable<MovieDto['facts']>
}

defineProps<Props>()
</script>

<template>
  <div class="flex flex-col gap-6">
    <div class="flex flex-col gap-2">
      <p class="text-xs font-semibold uppercase tracking-widest text-cyan-300">
        За кадром
      </p>

      <h2 class="text-3xl font-bold text-white">
        Интересные факты
      </h2>
    </div>

    <CinemaSharedFactsList :facts />
  </div>
</template>
