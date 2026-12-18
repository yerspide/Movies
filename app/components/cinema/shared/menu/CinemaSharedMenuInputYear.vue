<script setup lang="ts">
import { DIGITS_ONLY_REGEXP } from '#shared/constants/regexp'
const model = defineModel<string>({
  required: true
})

// Учитываем только четырехзначные числа выбранного года
const YEAR_MIN_LENGTH = 4

function onInput() {
  model.value = model.value.replace(DIGITS_ONLY_REGEXP, '').slice(0, YEAR_MIN_LENGTH)
}
</script>

<template>
  <input
    v-model="model"
    type="text"
    inputmode="numeric"
    class="
      flex rounded-xl border border-white/10
      bg-gray-900/80 px-3.5 py-3 text-sm text-gray-100
      outline-none transition duration-200 hover:border-cyan-300/40 hover:bg-gray-800/90
      focus-visible:border-cyan-300/40 focus-visible:bg-gray-800/90
    "
    @input="onInput"
  />
</template>
