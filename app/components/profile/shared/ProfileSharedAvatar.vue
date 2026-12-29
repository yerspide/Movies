<script setup lang="ts">
import { IMAGE_ALLOWED_TYPES } from '#shared/constants/image'
import { useFileDialog } from '@vueuse/core'
import { useSharedImage } from '~/composables/shared/image'
import type { VueClassType } from '~/types'
import LazySharedModalImage from '~/components/shared/modal/SharedModalImage.vue'
import { useSharedModal } from '~/composables/shared/modal'

interface Props {
  avatarUrl?: string | null
  avatarSizes: string
  width?: string | number
  height?: string | number
  alt?: string
  canEdit?: boolean
  loading?: boolean
  editButtonClass?: VueClassType
  sizeClass?: VueClassType
  roundedClass?: VueClassType
  iconClass?: VueClassType
  imageClass?: VueClassType
  hideOutline?: boolean
  canShowImageInModal?: boolean
}

const props = defineProps<Props>()

interface Emits {
  uploadFile: [File]
}

const emit = defineEmits<Emits>()

const { open } = useSharedModal(LazySharedModalImage)

function onOpenImageInModal() {
  if (props.canShowImageInModal && imageSource.value) {
    open({
      imageSrc: imageSource.value
    })
  }
}

const avatarContainer = ref<HTMLElement | null>(null)

const { open: openFileDialog, reset: resetFiles, onChange: onChangeFile } = useFileDialog({
  accept: IMAGE_ALLOWED_TYPES.join(','),
  multiple: false
})

const avatarClasses = computed(() => [props.sizeClass, props.roundedClass])

const {
  isImageError,
  isImageLoaded,
  imageSrc,
  onImageLoadedError,
  onImageLoaded,
  loadImageFromFile,
  resetImageState,
  validateImageFileWithNotification
} = useSharedImage()

const imageSource = computed(() => String(imageSrc.value || '') || props.avatarUrl)

function handleUpload(file?: File) {
  if (!file) {
    return
  }

  if (validateImageFileWithNotification(file)) {
    loadImageFromFile(file)

    resetFiles()
    emit('uploadFile', file)
  }
}

// Из под кэша nuxt image может не генерировать событие @load, делаем его поведение принудительно
function syncImageStateFromElement() {
  const image = avatarContainer.value?.querySelector('img')

  if (!image?.complete) {
    return
  }

  if (image.naturalWidth > 0) {
    onImageLoaded()
  } else {
    onImageLoadedError()
  }
}

watch(() => props.avatarUrl, (newUrl, oldUrl) => {
  if (newUrl !== oldUrl) {
    resetImageState()
  }
})

onChangeFile((files) => handleUpload(files?.[0]))

onMounted(syncImageStateFromElement)
</script>

<template>
  <SharedSkeleton :loading>
    <template #skeleton="{ skeletonClass }">
      <div :class="[skeletonClass, avatarClasses]" />
    </template>

    <template #default>
      <div
        ref="avatarContainer"
        class="shrink-0 relative overflow-hidden bg-gray-900"
        :class="[avatarClasses, { 'outline outline-gray-400': !hideOutline }]"
      >
        <NuxtImg
          v-if="imageSource"
          v-show="isImageLoaded"
          :key="imageSource"
          :src="imageSource"
          :width
          :height
          :alt
          :sizes="avatarSizes"
          preset="q80"
          class="size-full mx-auto object-cover"
          :class="[
            imageClass,
            { 'cursor-pointer': canShowImageInModal }
          ]"
          @click="onOpenImageInModal"
          @load="onImageLoaded"
          @error="onImageLoadedError"
        />

        <LazySharedSkeleton
          v-if="imageSource && !isImageLoaded && !isImageError"
          loading
          :class="avatarClasses"
          class="absolute size-full z-2"
        />

        <LazyIcon
          v-if="!imageSource || isImageError"
          name="custom:user"
          :class="iconClass"
          class="absolute top-1/2 left-1/2 -translate-1/2"
        />

        <LazySharedButton
          v-if="canEdit"
          v-animate="{ delay: 300 }"
          theme="gray"
          type="button"
          :class="editButtonClass"
          class="justify-center"
          title="Изменить фотографию"
          @click="openFileDialog"
        >
          <Icon name="custom:upload" />
        </LazySharedButton>
      </div>
    </template>
  </SharedSkeleton>
</template>
