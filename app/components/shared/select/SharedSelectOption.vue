<script setup lang="ts" generic="T extends string">
import { getFirstLetterUppercase } from '~/utils/text'

interface Props {
  text: T
  active?: boolean
}

const props = defineProps<Props>()


const optionTextCapitalized = computed(() => getFirstLetterUppercase(props.text))
</script>

<template>
  <button
    type="button"
    role="option"
    :disabled="active"
    class="
      flex max-w-full items-center justify-between gap-3 rounded-xl border px-3 py-2.5 text-left text-sm
      outline-none transition duration-150 focus-visible:ring-2 focus-visible:ring-cyan-300/30
    "
    :class="
      active
      ? 'border-cyan-300/25 bg-cyan-300/10 text-cyan-100'
      : 'cursor-pointer border-transparent text-gray-300 hover:bg-white/5 hover:text-white'
    "
  >
    <span class="truncate">
      {{ optionTextCapitalized }}
    </span>
    <span
      v-if="active"
      class="shrink-0 text-cyan-300 "
      aria-hidden="true"
    >
      &#10003; <!-- Иконка галочки в десятичной системе -->
    </span>
  </button>
</template>
