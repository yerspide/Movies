<script setup lang="ts">
import { storeToRefs } from 'pinia';

import { useSharedLoadingStore } from '~/store/shared/loading'

const sharedLoadingStore = useSharedLoadingStore()
const { isLoading } = storeToRefs(sharedLoadingStore)
</script>

<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>

    <ClientOnly>
      <notifications />
    </ClientOnly>

    <SharedVisualTransitionFade mode="out-in">
      <LazySharedPageLoading v-if="isLoading" />
    </SharedVisualTransitionFade>
  </div>
</template>
