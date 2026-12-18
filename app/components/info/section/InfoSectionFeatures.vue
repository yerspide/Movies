<script setup lang="ts">
import { usePoiskkinoSharedInfoFeatures } from '~/composables/poiskkino/shared/info/features'

const features = usePoiskkinoSharedInfoFeatures()
</script>

<template>
  <div class="container">
    <div class="flex flex-wrap items-end justify-between gap-5">
      <div>
        <p
          v-animate="{ delay: 300 }"
          class="mb-2 text-xs font-semibold uppercase tracking-widest text-cyan-300"
        >
          Всё для киномана
        </p>

        <h2
          v-animate="{ delay: 600 }"
          class="text-4xl font-bold tracking-tight text-white max-md:text-3xl">
          Больше, чем просто каталог
        </h2>
      </div>

      <p
        v-animate="{ delay: 900 }"
        class="max-w-md text-sm text-gray-400"
      >
        От&nbsp;поиска следующего фильма до&nbsp;знакомства с&nbsp;людьми, которые создают любимые истории.
      </p>
    </div>

    <div class="mt-9 grid gap-4 lg:grid-cols-3">
      <div
        v-for="(feature, idx) in features"
        :key="feature.id"
        v-animate="{ delay: 600 * (idx + 1) }"
      >
        <article
          class="
            group h-full relative overflow-hidden rounded-2xl border border-white/10
            bg-gray-900/70 p-6 transition duration-300 hover:-translate-y-1 hover:border-white/20
          "
        >
          <div class="flex flex-col h-full">
            <p class="text-xs font-semibold uppercase text-gray-500">
              {{ feature.category }}
            </p>

            <h3 class="mt-8 text-2xl font-semibold leading-snug text-white">
              {{ feature.title }}
            </h3>

            <p class="mt-3 grow leading-6 text-gray-400">
              {{ feature.description }}
            </p>

            <div class="pt-6 mt-auto">
              <NuxtLink
                :to="feature.to"
                class="
                  inline-flex w-fit items-center gap-2 text-sm
                  font-semibold text-cyan-300 transition-colors hover:text-cyan-200
                "
              >
                {{ feature.link }}

                <Icon
                  name="custom:arrow-right"
                  class="will-change-transform transition duration-500 group-hover:translate-x-1"
                />
              </NuxtLink>
            </div>
          </div>

          <SharedVisualSpot
            v-animate="{ delay: 900 * (idx + 1) }"
            :bg-class="feature.accentClass"
            size-class="size-44"
            blur-class="blur-[70px]"
            class="absolute -right-14 -top-14"
          />
        </article>
      </div>
    </div>
  </div>
</template>
