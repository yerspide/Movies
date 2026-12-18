<script setup lang="ts">
import { HEADER_PADDING_CLASSES } from '~/constants/classes'
import { useSharedAllMeta } from '~/composables/shared/all-meta'
import { useCanonicalLink } from '~/composables/shared/canonical-link'
import { DEFAULT_SERIALS_DESCRIPTION, DEFAULT_SERIALS_TITLE } from '~/constants/app'
import { SERIALS_PATH } from '~/constants/routes'
import { MovieType } from '~/types/poiskkino'

definePageMeta({
  layout: 'main'
})

useSharedAllMeta({
  title: DEFAULT_SERIALS_TITLE,
  description: DEFAULT_SERIALS_DESCRIPTION
})
useCanonicalLink()
</script>

<template>
  <div :class="HEADER_PADDING_CLASSES">
    <section>
      <CinemaSharedCatalog
        :default-content-type="MovieType.SERIES"
        eyebrow="Сериалы"
        heading="Истории, в которые хочется погрузиться"
        :description="DEFAULT_SERIALS_DESCRIPTION"
        :detail-route="SERIALS_PATH"
        catalog-name="Каталог сериалов"
      />
    </section>
  </div>
</template>
