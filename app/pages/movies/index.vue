<script setup lang="ts">
import { useSharedAllMeta } from '~/composables/shared/all-meta'
import { HEADER_PADDING_CLASSES } from '~/constants/classes'
import { useCanonicalLink } from '~/composables/shared/canonical-link'
import { DEFAULT_MOVIES_DESCRIPTION, DEFAULT_MOVIES_TITLE } from '~/constants/app'
import { MOVIES_PATH } from '~/constants/routes'
import { MovieType } from '~/types/poiskkino'

definePageMeta({
  layout: 'main'
})

useSharedAllMeta({
  title: DEFAULT_MOVIES_TITLE,
  description: DEFAULT_MOVIES_DESCRIPTION
})
useCanonicalLink()
</script>

<template>
  <div :class="HEADER_PADDING_CLASSES">
    <section>
      <CinemaSharedCatalog
        :default-content-type="MovieType.MOVIE"
        eyebrow="Фильмы"
        heading="Найдите фильм для своего вечера"
        :description="DEFAULT_MOVIES_DESCRIPTION"
        :detail-route="MOVIES_PATH"
        catalog-name="Каталог фильмов"
      />
    </section>
  </div>
</template>
