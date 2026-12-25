<script setup lang="ts">
interface Props {
  title: string
}

defineProps<Props>()

const active = defineModel<boolean>('active', {
  required: true
})

const dialog = ref<HTMLDialogElement | null>(null)

watch(active, async (isActive) => {
  await nextTick()

  if (isActive && dialog.value && !dialog.value.open) {
    dialog.value.showModal()
  } else if (!isActive && dialog.value?.open) {
    dialog.value.close()
  }
})

function close() {
  active.value = false
}
</script>

<template>
  <Teleport to="body">
    <SharedVisualTransitionFade>
      <dialog
        v-if="active"
        ref="dialog"
        class="
          fixed inset-0 m-0 flex h-dvh max-h-none w-screen max-w-none items-center justify-center
          overflow-y-auto bg-black/40 px-4 py-4 text-gray-100
        "
        @click.self="close"
        @close="close"
      >
        <div
          class="
            max-h-[calc(100dvh-2rem)] w-full max-w-xl overflow-y-auto overscroll-contain
            rounded-2xl border border-white/10 bg-gray-800 shadow-2xl
          "
        >
          <div
            class="flex items-center justify-between gap-4 border-b border-white/10 p-4">
            <h2 class="text-lg font-semibold text-white">
              {{ title }}
            </h2>

            <SharedButton
              theme="outline"
              aria-label="Закрыть"
              class="p-2 rounded-xl"
              custom-icon-name="custom:close"
              @click="close"
            />
          </div>

          <slot />
        </div>
      </dialog>
    </SharedVisualTransitionFade>
  </Teleport>
</template>
