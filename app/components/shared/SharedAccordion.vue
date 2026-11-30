<script setup lang="ts">
interface Props {
  active: boolean
  maxHeight: number
  opacityDurationMs?: number
  maxHeightDurationMs?: number
}

const props = withDefaults(defineProps<Props>(), {
  opacityDurationMs: 500,
  maxHeightDurationMs: 2000
})

const maxHeight = computed(() => `${props.maxHeight}px`)
const maxHeightDurationValue = computed(() => `${props.maxHeightDurationMs}ms`)
const opacityDurationValue = computed(() => `${props.opacityDurationMs}ms`)
</script>

<template>
  <div class="tc-accordion-content" :class="{ active }">
    <slot />
  </div>
</template>

<style lang="postcss" scoped>
.tc-accordion-content {
  overflow: hidden;
  max-height: 0;
  opacity: 0;
  transition: max-height v-bind(maxHeightDurationValue) ease, opacity v-bind(opacityDurationValue) ease;

  &.active {
    max-height: v-bind(maxHeight);
    opacity: 1;
  }
}
</style>