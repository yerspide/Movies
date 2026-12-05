<script setup lang="ts">
import type { PageListItem } from '~/types/pages.d'

interface Props {
  items: PageListItem[]
}

defineProps<Props>()
</script>

<template>
  <ul class="flex items-center max-lg:flex-col max-lg:items-stretch">
    <li v-for="link in items" :key="link.id">
      <AuthorizationLinkWithFallback
        :fallback-to="link.path"
        class="px-3 py-2 rounded-sm hover:bg-gray-700 transition-colors max-lg:block"
      >
        {{ link.name }}
      </AuthorizationLinkWithFallback>
    </li>
  </ul>
</template>
