<script setup lang="ts">
import { HEADER_PADDING_CLASSES } from '~/constants/classes'
import { useSharedAllMeta } from '~/composables/shared/all-meta'
import { useCanonicalLink } from '~/composables/shared/canonical-link'
import { DEFAULT_SERIALS_DESCRIPTION, DEFAULT_SERIALS_TITLE } from '~/constants/app'
import { MovieType } from '~/types/poiskkino'
import { useAuthProfileFavoriteMovie } from '~/composables/auth/profile/favorite-movie'

definePageMeta({
  layout: 'main'
})

const {
  canSave,
  favoredMoviesIds,
  toggleFavorite
} = useAuthProfileFavoriteMovie()

useSharedAllMeta({
  title: DEFAULT_SERIALS_TITLE,
  description: DEFAULT_SERIALS_DESCRIPTION
})
useCanonicalLink()
</script>

<template>
  <div :class="HEADER_PADDING_CLASSES" class="w-without-scrollbar">
    <section>
      <CinemaSharedCatalog
        :default-content-type="MovieType.SERIES"
        eyebrow="Сериалы"
        heading="Истории, в которые хочется погрузиться"
        :description="DEFAULT_SERIALS_DESCRIPTION"
        catalog-name="Каталог сериалов"
        :can-save
        :favored-movies-ids
        @toggle-favorite="toggleFavorite"
      />
    </section>
  </div>
</template>
