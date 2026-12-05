<script setup lang="ts">
import type { VueClassType } from '~/types'

interface Props {
  active: boolean
  wrapperClass?: VueClassType
  opacityDurationMs?: number
  heightDurationMs?: number
}

const props = withDefaults(defineProps<Props>(), {
  opacityDurationMs: 500,
  wrapperClass: '',
  heightDurationMs: 500,
})

const heightDurationValue = computed(() => `${props.heightDurationMs}ms`)
const opacityDurationValue = computed(() => `${props.opacityDurationMs}ms`)
</script>

<template>
  <div class="tc-accordion-content" :class="{ active }">
    <div class="tc-accordion-inner">
      <div :class="wrapperClass" class="flex flex-col">
        <slot />
      </div>
    </div>
  </div>
</template>

<style lang="postcss" scoped>
.tc-accordion-content {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition: grid-template-rows v-bind(heightDurationValue), opacity v-bind(opacityDurationValue);
  transition-timing-function: ease;

  .tc-accordion-inner {
    min-height: 0;
  }

  &.active {
    grid-template-rows: 1fr;
    opacity: 1;
  }
}
</style>
