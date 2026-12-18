<script setup lang="ts">
import type { VueClassType } from '~/types'

type Theme = 'red' | 'link' | 'blue' | 'cyan' | 'gray' | 'menu' | 'icon'

interface Props {
  theme: Theme
  customIconName?: string
  iconClass?: VueClassType
  type?: 'button' | 'submit' | 'reset'
}

defineProps<Props>()

const themeList = computed<Record<Theme, string>>(() => ({
  red: 'bg-red-600 text-white hover:bg-red-700',
  link: 'text-blue-500 hover:text-blue-600',
  blue: 'bg-blue-600 hover:bg-blue-700 text-white',
  cyan: 'bg-cyan-300 text-gray-950 hover:bg-cyan-200',
  gray: 'bg-gray-600 hover:bg-gray-700',
  menu: 'bg-gray-600 hover:bg-gray-700 text-white',
  icon: 'bg-transparent hover:bg-gray-500 text-white'
}))
</script>

<template>
  <button
    :type
    class="cursor-pointer flex items-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
    :class="themeList[theme]"
  >
    <Icon
      v-if="customIconName"
      :name="customIconName"
      :class="iconClass"
    />

    <div>
      <slot />
    </div>
  </button>
</template>
