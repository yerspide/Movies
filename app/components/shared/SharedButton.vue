<script setup lang="ts">
import type { VueClassType } from '~/types'

type Theme = 'red' | 'link' | 'blue' | 'cyan' | 'gray' | 'menu' | 'menu-danger' | 'icon' | 'outline'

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
  menu: 'bg-transparent text-gray-200 hover:bg-white/7 hover:text-white',
  outline: 'bg-gray-900/10 border border-white/10 text-gray-100 hover:bg-gray-900/60',
  'menu-danger': 'bg-transparent text-red-300 hover:bg-red-400/10 hover:text-red-200',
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

    <div v-if="$slots.default">
      <slot />
    </div>
  </button>
</template>
