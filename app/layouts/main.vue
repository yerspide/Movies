<script setup lang="ts">
import { ROOT_PATH } from '~/constants/routes'

// ToDo: возможно еще какие-то роуты будут
const CAN_HIDE_FOR_ROUTES = [ROOT_PATH]

const route = useRoute()

const canHideHeader = computed(() => CAN_HIDE_FOR_ROUTES.includes(route.path))
</script>

<template>
  <div class="flex flex-col min-h-screen">
    <SharedHeader class="fixed z-10 top-0 w-full" :can-hide="canHideHeader" />
    <main class="flex flex-col grow">
      <slot />
    </main>

    <SharedFooter class="mt-auto" />
  </div>
</template>
