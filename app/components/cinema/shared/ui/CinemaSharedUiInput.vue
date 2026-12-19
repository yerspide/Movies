<script setup lang="ts">
const model = defineModel<string>({
  required: true
})
</script>

<template>
  <input
    v-model="model"
    type="text"
    class="
      rounded-xl border border-white/10
      bg-gray-900/80 px-3.5 py-3 text-sm text-gray-100
      outline-none transition duration-200 hover:border-cyan-300/40 hover:bg-gray-800/90
      focus-visible:border-cyan-300/40 focus-visible:bg-gray-800/90
    "
  />
</template>
