<template>
  <button
    type="button"
    class="
      cursor-pointer rounded-xl border border-white/15 bg-white/10
      px-6 py-3 text-sm font-semibold text-white transition
      hover:border-cyan-300/40 hover:bg-cyan-300/10 disabled:cursor-wait disabled:opacity-60
    "
  >
    <slot />
  </button>
</template>
