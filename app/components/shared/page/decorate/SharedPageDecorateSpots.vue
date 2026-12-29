<template>
  <div>
    <SharedVisualSpot
      v-animate="{ delay: 500, animationName: 'fade-in-down' }"
      bg-class="bg-blue-300/60"
      size-class="size-40"
      blur-class="blur-[140px]"
      class="absolute top-0 right-0"
    />

    <SharedVisualSpot
      v-animate="{ delay: 500, animationName: 'fade-in-down' }"
      bg-class="bg-red-700"
      size-class="size-30"
      blur-class="blur-[120px]"
      class="absolute top-0 left-0"
    />

    <SharedVisualSpot
      v-animate="{ delay: 500, animationName: 'fade-in-up' }"
      bg-class="bg-green-700/10"
      size-class="size-100"
      blur-class="blur-[140px]"
      class="absolute top-30 left-1/2 -translate-x-1/2"
    />
  </div>
</template>
