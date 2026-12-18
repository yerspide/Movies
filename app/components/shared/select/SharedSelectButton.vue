<script setup lang="ts">
interface Props {
  text?: string
  defaultText?: string
  hasCaret?: boolean
  disabled?: boolean
}

defineProps<Props>()
</script>

<template>
  <button
    type="button"
    :aria-label="text || defaultText || 'Выбрать значение'"
    class="
      group flex max-w-full items-center justify-between gap-3 rounded-xl border border-white/10
      bg-gray-900/80 px-3.5 py-3 text-sm text-gray-100
      outline-none transition duration-200 hover:border-cyan-300/40 hover:bg-gray-800/90
      focus-visible:border-cyan-300/40 focus-visible:bg-gray-800/90
    "
    :class="{ 'cursor-not-allowed': disabled }"
  >
    <span class="text-start min-w-0 grow truncate font-medium">
      {{ text || defaultText }}
    </span>

    <Icon
      v-if="hasCaret"
      name="custom:chevron-down"
      class="shrink-0 text-gray-400 group-hover:text-cyan-200"
    />
  </button>
</template>
