import type { paths } from '#shared/types/poiskkino'
import { $fetch } from 'ofetch'
import createClient from 'openapi-fetch'

export default defineNuxtPlugin(() => {
  const {
    public: { poiskkinoApiToken, poiskkinoBaseUrl }
  } = useRuntimeConfig()

  const kinoFetch = createClient<paths>({
    baseUrl: poiskkinoBaseUrl,
    fetch: async (input: Request) => {
      let response

      try {
        response = await $fetch.raw(input, { ignoreResponseError: true })
      } catch (err) {
        // сетевые ошибки: FetchError содержит Response со стримами — не сериализуем
        const cause = err instanceof Error ? err : new Error(String(err))
        const error = new Error(`Request failed: ${cause.message}`)
        error.cause = cause

        throw error
      }
      // Под капотом $fetch.raw парсит данные через JSON.parse(data)
      // Возвращаем старое состояние чтобы его отдельно развернул openapi-fetch
      // Иначе получим ошибку о попытке двойного парсинга данных
      const data = response._data
      const body = typeof data === 'string' ? data : JSON.stringify(data)

      return new Response(body, {
        status: response.status,
        statusText: response.statusText
      })
    },
    headers: {
      'X-API-KEY': poiskkinoApiToken
    }
  })

  return {
    provide: { kinoFetch }
  }
})
