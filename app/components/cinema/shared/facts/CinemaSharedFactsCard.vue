<script setup lang="ts">
import type { MovieDto } from '~/types/poiskkino'
import { KINOPOISK_LINK } from '~/constants/links'

interface Props {
  fact: NonNullable<MovieDto['facts']>[number]
}

defineProps<Props>()

const isSpoilerOpened = ref(false)

function togleSpoilerAccordion() {
  isSpoilerOpened.value = !isSpoilerOpened.value
}
</script>

<template>
  <article class="border border-white/10 bg-gray-900/70 p-5 leading-7 text-gray-300">
    <div v-if="fact.spoiler" class="flex flex-col gap-1">
      <SharedButton
        type="button"
        theme="cyan"
        custom-icon-name="custom:star"
        class="w-fit px-2 rounded opacity-60 leading-6"
        @click="togleSpoilerAccordion"
      >
        Спойлерный факт
      </SharedButton>

      <SharedAccordion
        :active="isSpoilerOpened"
        :opacity-duration-ms="100"
        :height-duration-ms="200"
      >
        <SharedParsedTextWithLinks
          :text="fact.value"
          root-tag="p"
          :absolute-url="KINOPOISK_LINK"
        />
      </SharedAccordion>
    </div>

    <template v-else>
      <p>
        <span class="mr-2 text-cyan-300">✦</span>

        <SharedParsedTextWithLinks
          :text="fact.value"
          root-tag="span"
          :absolute-url="KINOPOISK_LINK"
        />
      </p>
    </template>
  </article>
</template>
