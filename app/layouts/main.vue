<script setup lang="ts">
import { ROOT_PATH } from '~/constants/routes'

// ToDo: возможно еще какие-то роуты будут
const CAN_HIDE_FOR_ROUTES = [ROOT_PATH]

const route = useRoute()

const canHideHeader = computed(() => CAN_HIDE_FOR_ROUTES.includes(route.path))
</script>

<template>
  <div class="flex flex-col min-h-screen">
    <SharedHeader class="w-without-scrollbar fixed z-10 top-0" :can-hide="canHideHeader" />
    <main class="w-without-scrollbar flex flex-col grow">
      <slot />
    </main>

    <SharedFooter class="w-without-scrollbar mt-auto" />
  </div>
</template>
