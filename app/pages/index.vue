<script setup lang="ts">
import { useCanonicalLink } from '~/composables/shared/canonical-link'
import { useOgMeta } from '~/composables/shared/og-meta'
import { HEADER_PADDING_CLASSES } from '~/constants/classes'

definePageMeta({
  layout: 'main'
})

useCanonicalLink()
useOgMeta()
</script>

<template>
  <div class="flex flex-col gap-15">
    <section>
      <InfoSectionMain :class="HEADER_PADDING_CLASSES" />
    </section>
    <section>
      <InfoSectionSources />
    </section>
    <section>
      <InfoSectionDemoMovie />
    </section>
  </div>
</template>
