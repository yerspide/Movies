import { DEFAULT_TITLE, DEFAULT_DESCRIPTION } from './app/constants/app'
import tailwindcss from '@tailwindcss/vite'
import svgLoader from 'vite-svg-loader'
import { MAX_LG, MAX_MD, MAX_SM, MAX_XL } from './app/constants/screens'

export default defineNuxtConfig({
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
    plugins: [
      tailwindcss(),
      svgLoader({
        svgoConfig: {
          plugins: [
            {
              name: 'preset-default',
              params: {
                overrides: {
                  removeViewBox: false,
                  cleanupIds: false
                }
              }
            }
          ]
        }
      })
    ]
  },
  runtimeConfig: {
    public: {
      apiToken: process.env.NUXT_API_TOKEN
    }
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
      scan: true,
      sizeLimitKb: 256
    },
    customCollections: [
      {
        prefix: 'custom',
        dir: './app/assets/icons'
      }
    ]
  },
  css: [
    '~/assets/css/core.css',
    '~/assets/css/animations.css',
    '~/assets/css/transition.css'
  ],
  modules: ['@pinia/nuxt', '@nuxt/eslint', '@nuxt/icon/module', '@nuxt/image', '@vueuse/nuxt/module'],
  devtools: { enabled: false }
})
