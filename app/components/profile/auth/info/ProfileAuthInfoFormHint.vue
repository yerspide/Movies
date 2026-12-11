<script setup lang="ts">
const HINT_LIST = [
  'Ваши основная информация станет доступной другим пользователям.',
  'Вы можете находить других пользователей а&nbsp;так же делиться с&nbsp;ними фильмами/сериалами.',
  'Основная информация которую вы добавляете к&nbsp;себе в&nbsp;профиль позволяет другим лучше узнать вас.'
]
</script>

<template>
  <div class="relative overflow-hidden px-3 pb-3 bg-gray-700 col-span-2">
    <div class="relative flex flex-col gap-5 z-2">
      <div
        v-animate="{ delay: 600, animationName: 'fade-in-left' }"
        class="rounded-full py-1.5 px-3 mt-3 text-sm bg-blue-400 w-fit ml-auto"
      >
        Подсказка
      </div>

      <ul class="list-disc pl-2 flex flex-col gap-2">
        <li
          v-for="(text, idx) in HINT_LIST"
          :key="idx"
          v-animate="{ delay: 1000 * (idx + 1), animationName: 'fade-in-up' }"
          v-html="text"
        />
      </ul>
    </div>

    <SharedVisualSpot
      v-animate="{ delay: 1300 }"
      bg-class="bg-pink-300"
      size-class="size-30"
      blur-class="blur-[100px]"
      class="absolute top-10 -left-10"
    />
    <SharedVisualSpot
      v-animate="{ delay: 1500, animationName: 'fade-in-down' }"
      bg-class="bg-blue-500"
      size-class="size-30"
      blur-class="blur-[120px]"
      class="absolute bottom-0 right-0"
    />
  </div>
</template>
