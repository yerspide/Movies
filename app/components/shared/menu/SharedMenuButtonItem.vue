<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'

interface Props {
  to?: RouteLocationRaw
  text: string
  buttonDisabled?: boolean
  customIconName?: string
  variant?: 'default' | 'danger'
}

const props = withDefaults(defineProps<Props>(), {
  to: undefined,
  customIconName: undefined,
  buttonDisabled: false,
  variant: 'default'
})

const theme = computed(() => props.variant === 'danger' ? 'menu-danger' : 'menu')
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
        :theme="theme"
        :disabled="isActive"
        :custom-icon-name="customIconName"
        :class="isActive ? 'bg-white/8 text-white' : ''"
        class="w-full justify-start rounded-xl px-3 py-2.5 text-sm font-medium"
        icon-class="size-5 shrink-0"
      >
        {{ text }}
      </SharedButton>
    </template>
  </NuxtLink>

  <SharedButton
    v-else
    :theme="theme"
    :disabled="buttonDisabled"
    :custom-icon-name="customIconName"
    class="w-full justify-start rounded-xl px-3 py-2.5 text-sm font-medium"
    icon-class="size-5 shrink-0"
  >
    {{ text }}
  </SharedButton>
</template>
