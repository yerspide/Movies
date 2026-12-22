<script setup lang="ts">
import type { MovieDto } from '~/types/poiskkino'

interface Props {
  facts: NonNullable<MovieDto['facts']>
}

defineProps<Props>()
</script>

<template>
  <ul class="grid gap-3 grid-cols-2 max-md:grid-cols-1">
    <li
      v-for="(fact, idx) in facts"
      :key="fact.value"
      v-animate="{ delay: idx % 2 === 0 ? 500 : 1000 }"
    >
      <CinemaSharedFactsCard :fact="fact" class="h-full rounded-2xl" />
    </li>
  </ul>
</template>
