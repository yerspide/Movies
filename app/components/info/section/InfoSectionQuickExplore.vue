<script setup lang="ts">
import { CINEMA_SEARCH_PATH, MOVIES_PATH, SERIALS_PATH } from '~/constants/routes'
import type { PageCardItem } from '~/types/page-cards'

const EXPLORE_CARDS: PageCardItem[] = [
  {
    id: 1,
    category: 'Уже знаете название?',
    title: 'Найдите фильм по названию',
    description: 'Введите название и сразу перейдите к подробной информации о фильме или сериале.',
    to: CINEMA_SEARCH_PATH,
    link: 'Открыть поиск',
    iconName: 'custom:magnify',
    accentClass: 'bg-cyan-300/15'
  },
  {
    id: 2,
    category: 'Хочется кино на вечер?',
    title: 'Выберите фильм по настроению',
    description: 'Настройте жанр, год и рейтинг, чтобы сузить каталог до подходящих вариантов.',
    to: MOVIES_PATH,
    link: 'Смотреть фильмы',
    iconName: 'custom:grid',
    accentClass: 'bg-violet-300/15'
  },
  {
    id: 3,
    category: 'Готовы к долгой истории?',
    title: 'Откройте мир сериалов',
    description: 'Изучите каталог сериалов и найдите историю, к которой захочется возвращаться.',
    to: SERIALS_PATH,
    link: 'Смотреть сериалы',
    iconName: 'custom:heart-outline',
    accentClass: 'bg-amber-300/15'
  }
]
</script>

<template>
  <InfoSectionCards :cards="EXPLORE_CARDS">
    <template #suptitle>
      С чего начать
    </template>

    <template #title>
      Найдите свою следующую историю
    </template>

    <template #description>
      Ищите знакомые названия или исследуйте каталоги, если пока не&nbsp;решили, что посмотреть.
    </template>
  </InfoSectionCards>
</template>
