<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'

interface Props {
  to?: RouteLocationRaw
  text: string
  buttonDisabled?: boolean
  customIconName?: string
}

defineProps<Props>()
</script>

<template>
  <NuxtLink
    v-if="to"
    :to="to"
    class="w-full"
    active-class="pointer-events-none"
  >
    <template #default="{ isActive }">
      <SharedButton
        theme="menu"
        tabindex="-1"
        :disabled="isActive"
        :custom-icon-name="customIconName"
        class="rounded-sm p-2 w-full"
        icon-class="text-xl"
      >
        {{ text }}
      </SharedButton>
    </template>
  </NuxtLink>

  <SharedButton
    v-else
    theme="menu"
    :disabled="buttonDisabled"
    :custom-icon-name="customIconName"
    class="rounded-sm p-2 w-full"
    icon-class="text-xl"
  >
    {{ text }}
  </SharedButton>
</template>
