<script setup lang="ts">
import { useCanonicalLink } from '~/composables/shared/canonical-link'
import { useOgMeta } from '~/composables/shared/og-meta'

definePageMeta({
  layout: 'main'
})

useCanonicalLink()
useOgMeta()
</script>

<template>
  <div class="flex flex-col gap-15">
    <section>
      <InfoSectionMain class="pt-23"/>
    </section>
    <section>
      <InfoSectionSources />
    </section>
    <section>
      <InfoSectionDemoMovie />
    </section>
  </div>
</template>