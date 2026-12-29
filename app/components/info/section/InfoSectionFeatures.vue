<script setup lang="ts">
import { usePoiskkinoSharedInfoFeatures } from '~/composables/poiskkino/shared/info/features'

const featuresCards = usePoiskkinoSharedInfoFeatures()
</script>

<template>
  <InfoSectionCards :cards="featuresCards">
    <template #suptitle>
      Всё для киномана
    </template>

    <template #title>
      Больше, чем просто каталог
    </template>

    <template #description>
      От&nbsp;поиска следующего фильма до&nbsp;знакомства с&nbsp;людьми, которые создают любимые истории.
    </template>
  </InfoSectionCards>
</template>
