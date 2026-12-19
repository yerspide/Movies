import type { MaybePromise } from "~/types"

interface ApiResult<DATA, ERROR> {
  data?: DATA
  error?: ERROR
  pending?: MaybeRef<boolean>
}

type FetchResponse<DATA, CACHE, ERROR> = MaybePromise<
  ApiResult<DATA, ERROR> | CACHE | DATA | undefined
>

function isApiResult<DATA, ERROR>(response: unknown): response is ApiResult<DATA, ERROR> {
  return (
    typeof response === 'object'
    && response !== null
    && ('data' in response || 'error' in response)
  )
}

/**
  Кастомизированый useAsyncData который может использоваться ТОЛЬКО совместно с
  фетчем для poiskkino - использовать только его
  Так же данный композабл требует обязательного возвращения значения вида

  ```ts
  try {
    // Допускается так же возврат кэшируемого значения
    if (state.value) {
      return state.value
    }

    const data = await request(...)
    state.value = data

    return data
  } catch(error) {
    throw error
  }
  ```
*/
export async function usePoiskkinoFetch<
  DATA,
  CACHE = DATA,
  ERROR = Record<string, unknown>
>(
  key: string,
  fetchCallback: () => FetchResponse<DATA, CACHE, ERROR>,
  options?: Parameters<typeof useAsyncData<DATA | CACHE>>['2']
) {
  const { data, error, pending } = await useAsyncData<DATA | CACHE>(
    key,
    async () => {
      const response = await fetchCallback()

      if (isApiResult<DATA, ERROR>(response)) {
        if (response.error) {
          throw createError({
            statusCode: 400,
            message: 'Ошибка загрузки данных - poiskkino',
            data: response.error
          })
        }

        if (response.data === undefined) {
          throw createError({
            statusCode: 502,
            message: 'Нет данных - poiskkino'
          })
        }

        return response.data
      }

      if (response === undefined) {
        throw createError({
          statusCode: 502,
          message: 'Нет данных - poiskkino'
        })
      }

      return response
    },
    options
  )

  return {
    data,
    error,
    pending
  }
}
