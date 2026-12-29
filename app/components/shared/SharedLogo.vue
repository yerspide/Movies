<script setup lang="ts">
import { SHORT_TITLE } from '~/constants/app'
import { useSharedLogo } from '~/composables/shared/logo'

const { logoPath } = useSharedLogo()
</script>

<template>
  <div class="flex items-center gap-3">
    <NuxtImg
      :src="logoPath"
      width="60"
      height="60"
      class="max-xl:size-10 max-sm:size-7"
      alt="Изображение логотипа"
    />

    <p class="text-2xl font-semibold max-xl:text-xl max-md:text-base max-sm:text-xs">
      {{ SHORT_TITLE }}
    </p>
  </div>
</template>
