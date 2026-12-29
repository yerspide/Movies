<script setup lang="ts">
import type { MovieDto } from '~/types/poiskkino'
import { MOVIES_PATH_SOURCES } from '~/constants/movie-sources'
import LazySharedModalImage from '~/components/shared/modal/SharedModalImage.vue'
import { useSharedModal } from '~/composables/shared/modal'

interface Props {
  src?: string
  movieName: string
  rating?: MovieDto['rating']
  canShowImageInModal?: boolean
}

const props = defineProps<Props>()

const { open: openImageModal } = useSharedModal(LazySharedModalImage)

function onOpenModalImage() {
  if (props.canShowImageInModal && props.src) {
    openImageModal({
      imageSrc: props.src
    })
  }
}
</script>

<template>
  <div>
    <div class="relative overflow-hidden rounded-3xl border border-white/10 bg-gray-900 shadow-2xl shadow-black/40">
      <NuxtImg
        v-if="src"
        :src
        :alt="`Постер фильма ${movieName}`"
        width="600"
        height="900"
        sizes="300px"
        preset="q80"
        :class="{ 'cursor-pointer': canShowImageInModal }"
        class="aspect-2/3 size-full object-cover"
        @click="onOpenModalImage"
      />

      <div v-else class="flex aspect-2/3 items-center justify-center px-6 text-center text-gray-500">
        Постер недоступен
      </div>

      <div class="absolute inset-x-0 bottom-0 bg-linear-to-t from-gray-950/95 to-transparent p-4 pt-12">

        <div v-if="rating?.kp" class="flex items-center gap-4">
          <LazyCinemaSharedUiRating :rating="rating.kp" />

          <span class="text-sm font-normal text-gray-300">
            {{ MOVIES_PATH_SOURCES.kinopoisk.name }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>
