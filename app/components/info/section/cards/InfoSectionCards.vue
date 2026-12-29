<script setup lang="ts">
import type { PageCardItem } from '~/types/page-cards'

interface Props {
  cards: PageCardItem[]
}

defineProps<Props>()
</script>

<template>
  <div class="flex flex-col gap-9">
    <div class="flex flex-wrap items-end justify-between gap-5">
      <div>
        <p
          v-if="$slots.suptitle"
          v-animate="{ delay: 300 }"
          class="mb-2 text-xs font-semibold uppercase tracking-widest text-cyan-300"
        >
          <slot name="suptitle" />
        </p>

        <h2
          v-if="$slots.title"
          v-animate="{ delay: 600 }"
          class="text-4xl font-bold tracking-tight text-white max-md:text-3xl"
        >
          <slot name="title" />
        </h2>
      </div>

      <p
        v-if="$slots.description"
        v-animate="{ delay: 900 }"
        class="max-w-md text-sm text-gray-400"
      >
        <slot name="description" />
      </p>
    </div>

    <div class="grid gap-4 lg:grid-cols-3">
      <div
        v-for="(item, idx) in cards"
        :key="item.id"
        v-animate="{ delay: 600 * (idx + 1) }"
      >
        <article
          class="
            group h-full relative overflow-hidden rounded-2xl border border-white/10
            bg-gray-900/70 p-6 transition duration-300 hover:-translate-y-1 hover:border-white/20
          "
        >
          <div class="flex flex-col h-full">
            <div v-if="item.iconName || item.category" class="flex items-center gap-3">
              <Icon
                v-if="item.iconName"
                :name="item.iconName"
                class="text-2xl text-cyan-200"
              />

              <p v-if="item.category" class="text-xs font-semibold uppercase text-gray-500">
                {{ item.category }}
              </p>
            </div>

            <h3 class="mt-8 text-2xl font-semibold leading-snug text-white">
              {{ item.title }}
            </h3>

            <p class="mt-3 grow leading-6 text-gray-400">
              {{ item.description }}
            </p>

            <div class="pt-6 mt-auto">
              <NuxtLink
                :to="item.to"
                class="
                  inline-flex w-fit items-center gap-2 text-sm
                  font-semibold text-cyan-300 transition-colors hover:text-cyan-200
                "
              >
                {{ item.link }}

                <Icon
                  name="custom:arrow-right"
                  class="will-change-transform transition duration-500 group-hover:translate-x-1"
                />
              </NuxtLink>
            </div>
          </div>

          <SharedVisualSpot
            v-animate="{ delay: 900 * (idx + 1) }"
            :bg-class="item.accentClass"
            size-class="size-44"
            blur-class="blur-[70px]"
            class="absolute -right-14 -top-14"
          />
        </article>
      </div>
    </div>
  </div>
</template>
