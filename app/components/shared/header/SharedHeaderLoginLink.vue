<script setup lang="ts">
import { LOGIN_PATH } from '~/constants/routes'
</script>

<template>
  <NuxtLink
    :to="LOGIN_PATH"
    class="group flex items-center gap-1 hover:bg-gray-700 transition-colors px-3 py-2 rounded-sm"
  >
    <span>
      Войти
    </span>
    <Icon name="custom:sign-in" class="group-hover:translate-x-1 group-hover:scale-120 transition-transform" />
  </NuxtLink>
</template>
