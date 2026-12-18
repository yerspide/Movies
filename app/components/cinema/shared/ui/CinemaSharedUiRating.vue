<script setup lang="ts">
import { getMovieRatingShorten } from '~/utils/movie'

interface Props {
  rating: number
}

const props = defineProps<Props>()

const ratingShorten = computed(() => getMovieRatingShorten(props.rating))
</script>

<template>
  <CinemaSharedUiLabel class="text-amber-300">
    <Icon name="custom:star" /> {{ ratingShorten }}
  </CinemaSharedUiLabel>
</template>
