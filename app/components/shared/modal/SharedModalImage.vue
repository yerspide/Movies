<script setup lang="ts">
import { useSharedImage } from '~/composables/shared/image'

interface Props {
  imageSrc: string
}

defineProps<Props>()

const {
  isImageError,
  isImageLoaded,
  onImageLoaded,
  onImageLoadedError
} = useSharedImage()

const emit = defineEmits<{
  close: []
}>()
</script>

<template>
  <SharedModalMain
    title="Просмотр фото"
    window-class="max-w-200 max-h-[80%]"
    @close="emit('close')"
  >
    <div class="relative size-full">
      <p v-if="isImageError" class="absolute inset-0 flex justify-center pt-30 text-red-700">
        Не удалось загрузить фото
      </p>

      <LazySharedSkeleton
        v-else-if="!isImageLoaded"
        loading
        class="absolute! inset-0 size-full"
      />

      <NuxtImg
        :src="imageSrc"
        :class="{ 'opacity-0': !isImageLoaded || isImageError }"
        width="100%"
        height="100%"
        alt="Предварительный просмотр фотографии"
        class="size-full object-cover"
        preset="q80"
        @load="onImageLoaded"
        @error="onImageLoadedError"
      />
    </div>
  </SharedModalMain>
</template>
