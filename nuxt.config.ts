import tailwindcss from '@tailwindcss/vite'
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE } from './app/constants/app'
import { MAX_LG, MAX_MD, MAX_SM, MAX_XL } from './app/constants/screens'
import { FILE_PATH as SUPABASE_FILE_TYPES_PATH } from './script/constants/supabase'
import packageJson from './package.json'

export default defineNuxtConfig({
  compatibilityDate: '2026-10-19',

  devtools: { enabled: false },

  experimental: {
    payloadExtraction: true
  },

  app: {
    rootId: 'movies-app',
    head: {
      title: DEFAULT_TITLE,
      htmlAttrs: { lang: 'ru' },
      meta: [
        {
          charset: 'utf-8'
        },
        {
          name: 'viewport',
          content:
            'width=device-width, initial-scale=1.0, minimum-scale=1.0, maximum-scale=1.0, user-scalable=no, interactive-widget=resizes-content'
        },
        {
          name: 'description',
          content: DEFAULT_DESCRIPTION
        }
      ],
      link: [
        {
          rel: 'icon',
          type: 'image/svg+xml',
          href: '/icons/logo.svg'
        }
      ]
    }
  },

  vite: {
    plugins: [tailwindcss()]
  },

  nitro: {
    preset: 'vercel'
  },

  supabase: {
    useSsrCookies: true,
    redirect: false,
    timezone: 'browser',
    types: `./${SUPABASE_FILE_TYPES_PATH}`,
  },

  image: {
    inject: true,
    presets: {
      q80: {
        modifiers: {
          quality: 80,
          format: 'webp'
        }
      }
    },

    screens: {
      sm: MAX_SM + 1,
      md: MAX_MD + 1,
      lg: MAX_LG + 1,
      xl: MAX_XL + 1
    }
  },

  icon: {
    clientBundle: {
      scan: true
    },
    customCollections: [
      {
        prefix: 'custom',
        dir: './app/assets/icons'
      }
    ]
  },

  runtimeConfig: {
    public: {
      appVersion: packageJson.version,
      baseUrl: process.env.NUXT_PUBLIC_BASE_URL,
      poiskkinoBaseUrl: process.env.NUXT_PUBLIC_POISKKINO_BASE_URL,
      poiskkinoApiToken: process.env.NUXT_PUBLIC_POISKKINO_API_TOKEN,
      supabase: {
        url: process.env.NUXT_SUPABASE_PROJECT_URL,
        key: process.env.NUXT_SUPABASE_PUBLISH_KEY
      }
    },
    supabaseSecretKey: process.env.NUXT_SUPABASE_SECRET_KEY
  },

  css: [
    '~/assets/css/core.css',
    '~/assets/css/animations.css',
    '~/assets/css/transition.css',
    '~/assets/css/notification.css',
    '~/assets/css/classes.css',
    '~/assets/css/floating-vue.css',
    'floating-vue/dist/style.css'
  ],

  modules: [
    '@pinia/nuxt',
    '@nuxt/eslint',
    '@nuxt/icon/module',
    '@nuxt/image',
    '@vueuse/nuxt/module',
    '@nuxtjs/supabase'
  ]
})
