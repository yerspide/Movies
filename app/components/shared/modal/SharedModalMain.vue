<script setup lang="ts">
import type { VueClassType } from '~/types'

interface Props {
  title: string
  windowClass?: VueClassType
}

defineProps<Props>()

const emit = defineEmits<{
  close: []
}>()

useHead({
  bodyAttrs: {
    class: 'overflow-hidden'
  }
})
</script>

<template>
  <dialog
    ref="dialog"
    class="
      fixed inset-0 z-10 m-0 flex h-dvh max-h-none w-screen max-w-none items-center justify-center
      overflow-y-auto bg-black/40 px-4 py-4 text-gray-100
    "
    @click.self="emit('close')"
    @close="emit('close')"
  >
    <div
      class="
        flex max-h-[calc(100dvh-2rem)] w-full flex-col overflow-hidden
        rounded-2xl border border-white/10 bg-gray-800 shadow-2xl
      "
      :class="windowClass"
    >
      <div
        class="flex shrink-0 items-center justify-between gap-4 border-b border-white/10 p-4"
      >
        <h2 class="text-lg font-semibold text-white">
          {{ title }}
        </h2>

        <SharedButton
          theme="outline"
          aria-label="Закрыть"
          class="p-2 rounded-xl"
          custom-icon-name="custom:close"
          @click="emit('close')"
        />
      </div>

      <div class="tc-scrollbar-thin-custom overflow-y-auto overscroll-contain">
        <slot />
      </div>
    </div>
  </dialog>
</template>
