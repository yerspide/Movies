<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useSharedModalInstance } from '~/composables/shared/modal/instance'
import { MAIN_MODAL_KEY } from '~/constants/modal'
import { useSharedLoadingStore } from '~/store/shared/loading'
import type { ModalInstanceController } from '~/types/modal'

const sharedLoadingStore = useSharedLoadingStore()
const { isLoading } = storeToRefs(sharedLoadingStore)

const {
  modalActive,
  modalComponent,
  modalProps,
  setModalComponent,
  openModal,
  closeModal,
  toggleModal
} = useSharedModalInstance()

provide<ModalInstanceController>(MAIN_MODAL_KEY, {
  active: modalActive,
  component: modalComponent,
  props: modalProps,
  setComponent: setModalComponent,
  open: openModal,
  close: closeModal,
  toggle: toggleModal
})
</script>

<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>

    <ClientOnly>
      <notifications />
    </ClientOnly>

    <SharedVisualTransitionFade mode="out-in">
      <LazySharedPageLoading v-if="isLoading" />
    </SharedVisualTransitionFade>

    <SharedVisualTransitionFade mode="out-in">
      <component
        v-if="modalActive && modalComponent"
        :is="modalComponent"
        v-bind="modalProps"
        @close="closeModal"
      />
    </SharedVisualTransitionFade>
  </div>
</template>
