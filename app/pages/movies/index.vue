<script setup lang="ts">
import { useSharedAllMeta } from '~/composables/shared/all-meta'
import { HEADER_PADDING_CLASSES } from '~/constants/classes'
import { useCanonicalLink } from '~/composables/shared/canonical-link'
import { DEFAULT_MOVIES_DESCRIPTION, DEFAULT_MOVIES_TITLE } from '~/constants/app'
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
  title: DEFAULT_MOVIES_TITLE,
  description: DEFAULT_MOVIES_DESCRIPTION
})
useCanonicalLink()
</script>

<template>
  <div :class="HEADER_PADDING_CLASSES" class="w-without-scrollbar">
    <section>
      <CinemaSharedCatalog
        :default-content-type="MovieType.MOVIE"
        eyebrow="Фильмы"
        heading="Найдите фильм для своего вечера"
        :description="DEFAULT_MOVIES_DESCRIPTION"
        catalog-name="Каталог фильмов"
        :can-save
        :favored-movies-ids
        @toggle-favorite="toggleFavorite"
      />
    </section>
  </div>
</template>
