<script setup lang="ts">
import { REGISTRATION_BENEFITS } from '~/constants/registration'
</script>

<template>
  <div class="flex flex-col gap-5">
    <p
      v-animate
      class="text-xs font-semibold uppercase tracking-widest text-cyan-300"
    >
      Все важное — под рукой
    </p>

    <div class="grid gap-3 grid-cols-3 text-left max-md:grid-cols-1">
      <article
        v-for="benefit in REGISTRATION_BENEFITS"
        :key="benefit.title"
        v-animate
        class="flex flex-col gap-2 rounded-2xl border border-white/10 bg-gray-900/30 p-3"
      >
        <p class="text-sm font-semibold text-white">
          {{ benefit.title }}
        </p>

        <p class="text-sm leading-6 text-gray-400">
          {{ benefit.description }}
        </p>
      </article>
    </div>
  </div>
</template>
