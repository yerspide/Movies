<script setup lang="ts">
interface Props {
  group?: boolean
}

defineProps<Props>()
</script>

<template>
  <Transition name="fade" :group>
    <slot />
  </Transition>
</template>