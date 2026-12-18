<script setup lang="ts">
import { LOGIN_PATH } from '~/constants/routes'
</script>

<template>
  <NuxtLink
    :to="LOGIN_PATH"
    class="
      group inline-flex items-center justify-center gap-2 rounded-xl
      bg-cyan-300 px-4 py-2.5 text-sm font-semibold text-gray-950
      transition-colors hover:bg-cyan-200
    "
  >
    <span>
      Войти в аккаунт
    </span>

    <Icon name="custom:sign-in" class="will-change-transform transition-transform group-hover:translate-x-0.5" />
  </NuxtLink>
</template>
