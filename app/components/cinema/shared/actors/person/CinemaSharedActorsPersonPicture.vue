<script setup lang="ts">
interface Props {
  width: string | number
  height: string | number
  photo?: string | null
  avatarSizes: string
  actorName: string
}

const props = defineProps<Props>()

const alt = computed(() => `Фотография ${props.actorName}`)
</script>

<template>
  <ProfileSharedAvatar
    :avatar-url="photo"
    :width
    :height
    :alt
    hide-outline
    :avatar-sizes
    size-class="aspect-3/4"
    icon-class="text-[100px] text-gray-500"
    image-class="transition duration-500 group-hover:scale-102"
  />
</template>
