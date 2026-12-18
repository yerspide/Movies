<script setup lang="ts">
interface Props {
  label: string
}

defineProps<Props>()
</script>

<template>
  <div class="flex flex-col gap-2">
    <span class="text-sm">
      {{ label }}
    </span>

    <slot />
  </div>
</template>
