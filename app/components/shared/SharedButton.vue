<script setup lang="ts">
type Theme = 'red' | 'link' | 'blue' | 'gray'

interface Props {
  theme: Theme
  centering?: boolean
}

const props = defineProps<Props>()

const themeList = computed<Record<Theme, string>>(() => ({
  red: 'bg-red-600 text-white hover:bg-red-700',
  link: 'text-blue-500 hover:text-blue-600',
  blue: 'bg-blue-600 hover:bg-blue-700 text-white',
  gray: 'bg-gray-500 hover:bg-gray-700'
}))

const centeringClass = computed(() => ({
  'flex items-center justify-center': props.centering
}))
</script>

<template>
  <button
    class="cursor-pointer disabled:opacity-80 disabled:cursor-not-allowed"
    :class="[themeList[theme], centeringClass]"
  >
    <slot/>
  </button>
</template>
