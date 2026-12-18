<script setup lang="ts">
import { useCanonicalLink } from '~/composables/shared/canonical-link'
import { useSharedAllMeta } from '~/composables/shared/all-meta'
import { HEADER_PADDING_CLASSES } from '~/constants/classes'
import { DEFAULT_TITLE, DEFAULT_DESCRIPTION } from '~/constants/app'

definePageMeta({
  layout: 'main'
})

useSharedAllMeta({
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION
})
useCanonicalLink()
</script>

<template>
  <div class="flex flex-col gap-24 max-md:gap-16">
    <section>
      <InfoSectionMain :class="HEADER_PADDING_CLASSES" />
    </section>
    <section>
      <InfoSectionFeatures />
    </section>
    <section>
      <InfoSectionDemoMovie />
    </section>
    <section>
      <InfoSectionSources />
    </section>
  </div>
</template>
