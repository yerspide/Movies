<script setup lang="ts">
import type { PageListItem } from '~/types/pages.d'

interface Props {
  items: PageListItem[]
}

defineProps<Props>()

const route = useRoute()

function isActive(path: string) {
  return route.path.startsWith(path)
}
</script>

<template>
  <ul class="flex gap-1 max-lg:flex-col max-lg:items-stretch max-lg:gap-1">
    <li v-for="link in items" :key="link.id">
      <NuxtLink
        :to="link.path"
        class="
          flex rounded-full px-4 py-2 text-sm font-medium transition-colors
          duration-200 max-lg:w-full max-lg:rounded-xl max-lg:px-4 max-lg:py-3
        "
        :class="
          isActive(link.path)
          ? 'bg-white/10 text-white'
          : 'text-gray-400 hover:bg-white/10 hover:text-white'
        "
      >
        {{ link.name }}
      </NuxtLink>
    </li>
  </ul>
</template>
