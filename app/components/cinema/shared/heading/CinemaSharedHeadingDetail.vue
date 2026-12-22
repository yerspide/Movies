<template>
  <dl class="flex flex-col gap-1 rounded-xl border border-white/8 bg-white/3 p-4">
    <dt class="text-sm text-gray-500">
      <slot name="head" />
    </dt>

    <dd class="text-gray-200">
      <slot name="body" />
    </dd>
  </dl>
</template>
