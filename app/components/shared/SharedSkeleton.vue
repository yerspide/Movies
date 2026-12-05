<script setup lang="ts">
interface Props {
  loading?: boolean
  bgClass?: string
}

const props = withDefaults(defineProps<Props>(), {
  bgClass: 'bg-gray-600'
})

const $attrs = useAttrs()

const componentClass = computed(() => [
  'tc-skeleton relative overflow-hidden',
  $attrs.class,
  props.bgClass
])

const attrsWithoutClass = computed(() => {
  const result = { ...$attrs }
  delete result.class

  return result
})

defineOptions({
  inheritAttrs: false
})
</script>

<template>
  <slot
    v-if="loading"
    name="skeleton"
    :skeleton-class="componentClass"
  >
    <div
      :class="componentClass"
      v-bind="attrsWithoutClass"
    />
  </slot>
  <slot v-else />
</template>

<style lang="postcss">
.tc-skeleton {
  position: relative;
  overflow: hidden;
  &::after {
    content: "";
    position: absolute;
    top: 0;
    left: -150%;
    height: 100%;
    width: 150%;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(255, 255, 255, 0.2),
      transparent
    );
    animation: shimmer 1.5s infinite;
  }
}
</style>
