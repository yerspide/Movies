<script setup lang="ts">
import { DEFAULT_HIDE_DROPDOWN_DELAY } from '~/constants/dropdown'

interface Props {
  delay?: {
    hide: number
    show: number
  }
}

withDefaults(defineProps<Props>(), {
  delay: () => ({
    hide: DEFAULT_HIDE_DROPDOWN_DELAY,
    show: 0
  })
})

</script>

<template>
  <VDropdown :delay>
    <slot />

    <template #popper="{ hide }">
      <slot name="popper" :hide />
    </template>
  </VDropdown>
</template>
