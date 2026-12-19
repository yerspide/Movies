<div align="center">

# 🎬 Все о фильмах

Находите фильмы и сериалы для своего следующего вечера.

[Фильмы](https://movies-6szp.vercel.app/movies) ·
[Сериалы](https://movies-6szp.vercel.app/serials) ·
[Поиск](https://movies-6szp.vercel.app/cinema/search.vue) ·
[Профили](https://movies-6szp.vercel.app/profile)

![Nuxt](https://img.shields.io/badge/Nuxt-4-00DC82?logo=nuxt.js&logoColor=white)
![Vue](https://img.shields.io/badge/Vue-3-42B883?logo=vue.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)

</div>

## О проекте

**Все о фильмах** — веб-приложение с каталогами фильмов и сериалов, поиском по названию и пользовательскими профилями. Данные о кино загружаются из PoiskKino, а авторизация и профили пользователей работают через Supabase.

### Возможности

- Каталоги фильмов и сериалов с фильтрами по жанру, году, рейтингу и типу.
- Поиск фильмов и сериалов по названию с постраничной загрузкой результатов.
- Карточки с постерами, оценками и основной информацией о тайтле.
- Регистрация, вход и редактирование профиля с загрузкой аватара.
- Адаптивный интерфейс, метаданные для поисковых систем и Open Graph.

## Технологии

- [Nuxt 4](https://nuxt.com/) и [Vue 3](https://vuejs.org/)
- TypeScript
- Tailwind CSS 4
- Pinia и VueUse
- Supabase
- PoiskKino API

## Быстрый старт

### Требования

- Node.js, совместимый с используемой версией Nuxt.
- npm.
- Ключ API PoiskKino и Supabase.

### Установка

```bash
npm install
cp .env.example .env
```

Заполните `.env` значениями из настроек PoiskKino и Supabase, затем запустите приложение:

```bash
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

## Переменные окружения

| Переменная | Назначение |
| --- | --- |
| `NUXT_PUBLIC_BASE_URL` | Публичный URL приложения; используется в метаданных сайта и Open Graph. |
| `NUXT_PUBLIC_POISKKINO_BASE_URL` | Базовый URL API PoiskKino. |
| `NUXT_PUBLIC_POISKKINO_API_TOKEN` | Ключ API PoiskKino. |
| `NUXT_SUPABASE_PROJECT_URL` | URL проекта Supabase. |
| `NUXT_SUPABASE_PUBLISH_KEY` | Публичный ключ Supabase. |
| `NUXT_SUPABASE_SECRET_KEY` | Секретный ключ Supabase для серверной конфигурации. Не публикуйте его и не добавляйте в репозиторий. |
| `SUPABASE_PROJECT_ID` | ID проекта Supabase для генерации типов. |

Все значения можно оставить пустыми в `.env.example`; заполните их локально в `.env`. Не передавайте секретные ключи в клиентский код и не коммитьте `.env`.

## Основные страницы

| URL | Страница |
| --- | --- |
| `/` | Главная |
| `/movies` | Каталог фильмов |
| `/serials` | Каталог сериалов |
| `/cinema/search` | Поиск по фильмам и сериалам |
| `/login` | Вход и регистрация |
| `/profile` | Профиль текущего пользователя |
| `/profile/settings` | Настройки профиля |

## Команды

| Команда | Действие |
| --- | --- |
| `npm run dev` | Запустить сервер разработки. |
| `npm run build` | Собрать production-версию приложения. |
| `npm run preview` | Локально запустить production-сборку. |
| `npm run generate` | Сгенерировать статическую версию приложения. |
| `npm run lint` | Проверить код ESLint. |
| `npm run lint:fix` | Исправить автоматически устранимые замечания ESLint. |
| `npm run typecheck` | Проверить TypeScript через `tsc`. |
| `npx vue-tsc --noEmit` | Проверить типы Vue-компонентов и шаблонов. |
| `npm run generate:types` | Обновить типы PoiskKino и Supabase. |

Генерация типов Supabase требует настроенного `SUPABASE_PROJECT_ID` и доступа к проекту. Генерация типов PoiskKino обращается к его OpenAPI-документации.

## Структура проекта

```text
app/
  api/            Клиентские API-функции
  components/     Vue-компоненты интерфейса
  composables/    Повторно используемая логика
  constants/      Константы приложения
  pages/          Страницы и маршруты Nuxt
  store/          Состояние Pinia
  types/          Типы приложения
  utils/          Вспомогательные функции
public/           Статические ресурсы
server/           Серверные API-маршруты
shared/           Общие типы и схемы
script/           Скрипты генерации типов
```

## Production

Создайте сборку и запустите её для локальной проверки:

```bash
npm run build
npm run preview
```

Для production Nuxt настроен на сборку с Nitro preset для Vercel. Перед публикацией задайте переменные окружения в настройках окружения деплоя.
