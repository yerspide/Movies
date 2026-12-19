<script setup lang="ts">
import { useSharedAllMeta } from '~/composables/shared/all-meta'
import { useCanonicalLink } from '~/composables/shared/canonical-link'
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE } from '~/constants/app'
import { HEADER_PADDING_CLASSES } from '~/constants/classes'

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
  <div class="flex flex-col gap-24 max-md:gap-16 pb-10">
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
