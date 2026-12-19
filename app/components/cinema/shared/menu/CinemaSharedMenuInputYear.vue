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
  <CinemaSharedUiInput
    v-model="model"
    inputmode="numeric"
    @input="onInput"
  />
</template>
