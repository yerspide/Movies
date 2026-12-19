<template>
  <div class="flex flex-col">
    <p class="mb-2 text-xs font-semibold uppercase tracking-widest text-cyan-300">
      <slot name="eyebrow" />
    </p>

    <h1 class="text-4xl font-bold tracking-tight text-white max-md:text-3xl">
      <slot name="title" />
    </h1>

    <p class="mt-3 leading-7 text-gray-400">
      <slot name="description" />
    </p>

    <div v-if="$slots.after" class="mt-6">
      <slot name="after" />
    </div>
  </div>
</template>
