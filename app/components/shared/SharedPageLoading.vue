<script setup lang="ts">
useHead({
  bodyAttrs: {
    class: 'overflow-hidden'
  }
})
</script>

<template>
  <div class="absolute inset-0 bg-black/50 z-10 flex items-center justify-center">
    <span class="tc-loader" />
  </div>
</template>


<style lang="postcss" scoped>
.tc-loader {
  --color-spinner-line-first: #1900FF;
  --color-spinner-line-second: #FF0000;
  --spinner-size: 2px;

  transform: rotateZ(45deg);
  perspective: calc(1000 * var(--spinner-size));
  border-radius: 50%;
  width: calc(48 * var(--spinner-size));
  height: calc(48 * var(--spinner-size));
  color: var(--color-spinner-line-first);

  &::after, &::before {
    content: '';
    display: block;
    position: absolute;
    top: 0;
    left: 0;
    width: inherit;
    height: inherit;
    border-radius: 50%;
    transform: rotateX(70deg);
    animation: 1s spin linear infinite;
  }

  &:after {
    color: var(--color-spinner-line-second);
    transform: rotateY(70deg);
    animation-delay: 0.4s;
  }
}

@keyframes spin {
  0%,
  100% {
    box-shadow: 0.2em 0 0 0 currentcolor;
  }
  12% {
    box-shadow: 0.2em 0.2em 0 0 currentcolor;
  }
  25% {
    box-shadow: 0 0.2em 0 0 currentcolor;
  }
  37% {
    box-shadow: -0.2em 0.2em 0 0 currentcolor;
  }
  50% {
    box-shadow: -0.2em 0 0 0 currentcolor;
  }
  62% {
    box-shadow: -0.2em -0.2em 0 0 currentcolor;
  }
  75% {
    box-shadow: 0 -0.2em 0 0 currentcolor;
  }
  87% {
    box-shadow: 0.2em -0.2em 0 0 currentcolor;
  }
}
</style>
