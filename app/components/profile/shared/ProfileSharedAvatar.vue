<script setup lang="ts">
import type { VueClassType } from '~/types'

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
}

const props = defineProps<Props>()

const avatarClasses = computed(() => [props.sizeClass, props.roundedClass])

const isImageLoading = ref(false)
const isImageError = ref(false)

function onImageLoading() {
  isImageLoading.value = true
  isImageError.value = false
}

function onImageLoadingError() {
  isImageLoading.value = false
  isImageError.value = true
}
</script>

<template>
  <SharedSkeleton :loading>
    <template #skeleton="{ skeletonClass }">
      <div
        class="rounded-xl"
        :class="[skeletonClass, avatarClasses]"
      />
    </template>

    <template #default>
      <div class="shrink-0 relative overflow-hidden bg-gray-900 outline outline-gray-400" :class="avatarClasses">

        <NuxtImg
          v-if="avatarUrl"
          :src="avatarUrl"

          :alt
          :sizes="avatarSizes"
          preset="q80"
          class="h-full mx-auto"
          @load="onImageLoading"
          @error="onImageLoadingError"
        />

        <Icon v-if="!avatarUrl" name="custom:user" class="absolute top-1/2 left-1/2 -translate-1/2 text-[3em]" />

        <SharedButton
          v-if="canEdit"
          v-animate="{ delay: 300 }"
          theme="gray"
          :class="editButtonClass"
          title="Изменить фотографию"
        >
          <Icon name="custom:upload" />
        </SharedButton>
      </div>
    </template>
  </SharedSkeleton>
</template>
