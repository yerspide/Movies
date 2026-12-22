<script setup lang="ts">
import { SegmentType } from '~/types/text'
import { getTextPartsWithLinks } from '~/utils/link'

interface Props {
  rootTag: string
  text: string
  absoluteUrl: string
}

const props = defineProps<Props>()

const parts = computed(() => getTextPartsWithLinks(props.text, props.absoluteUrl))
</script>

<template>
  <component :is="rootTag">
    <template v-for="(part, idx) in parts" :key="`${part.text}_${idx}`">
      <NuxtLink
        v-if="part.type === SegmentType.LINK"
        :to="part.href"
        target="_blank"
        class="
          text-cyan-300 underline decoration-cyan-300/40 underline-offset-2 transition hover:text-cyan-200
        "
      >
        {{ part.text }}
      </NuxtLink>
      <template v-else>
        {{ part.text }}
      </template>
    </template>
  </component>
</template>
