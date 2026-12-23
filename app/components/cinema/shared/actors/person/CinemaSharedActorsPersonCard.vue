<script setup lang="ts">
import type { MovieDto } from '~/types/poiskkino'
import { KINOPOISK_LINK } from '~/constants/links'

interface Props {
  actor: NonNullable<MovieDto['persons']>[number]
}

const props = defineProps<Props>()

const actorName = computed(() => props.actor.name || props.actor.enName || 'Страница актёра')
const link = computed(() => `${KINOPOISK_LINK}/name/${props.actor.id}`)
</script>

<template>
  <NuxtLink
    :to="link"
    target="_blank"
    class="
      group flex flex-col border border-white/10 bg-gray-900/70 transition
      hover:-translate-y-1 overflow-hidden hover:border-cyan-300/40
    "
  >
    <CinemaSharedActorsPersonPicture
      width="320"
      height="400"
      avatar-sizes="320px"
      :photo="actor.photo"
      :actor-name="actorName"
    />

    <div class="flex flex-col gap-3 p-3 h-full">
      <div class="flex flex-col gap-0.5">
        <h3 :title="actorName" class="font-semibold word-break text-white group-hover:text-cyan-200">
          {{ actorName }}
        </h3>

        <p
          v-if="actor.enName"
          :title="actor.enName"
          class="text-sm text-gray-200 word-break"
        >
          ({{ actor.enName }})
        </p>
      </div>

      <p
        v-if="actor.description"
        class="word-break line-clamp-2 text-xs text-gray-400"
        :title="actor.description"
      >
        {{ actor.description }}
      </p>

      <p v-else class="text-xs text-cyan-300 mt-auto">
        Биография на&nbsp;Кинопоиске
      </p>
    </div>
  </NuxtLink>
</template>
