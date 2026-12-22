<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'

interface Props {
  to?: RouteLocationRaw
}

defineProps<Props>()
</script>


<template>
  <NuxtLink v-if="to" :to>
    <slot />
  </NuxtLink>

  <slot v-else />
</template>
