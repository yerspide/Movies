interface ApiResult<DATA, ERROR> {
  data?: DATA
  error?: ERROR
  pending?: MaybeRef<boolean>
}

/**
  Кастомизированый useAsyncData который может использоваться ТОЛЬКО совместно с
  фетчем для poiskkino - использовать только его
  @description
  Так же данный композабл требует обязательного возвращения значения вида
  try {
    const data = await request(...)

    state.value = data

    return data
  } catch(error) {
    throw error
  }
*/
export async function usePoiskkinoFetch<DATA, ERROR = Record<string, unknown>>(
  key: string,
  fetchCallback: () => Promise<ApiResult<DATA, ERROR> | undefined>,
  options?: Parameters<typeof useAsyncData<DATA>>['2']
) {
  const { data, error, pending } = await useAsyncData<DATA>(
    key,
    async () => {
      const response = await fetchCallback()

      if (response?.error) {
        throw createError({
          statusCode: 400,
          message: 'Ошибка загрузки данных - poiskkino',
          data: response.error
        })
      }

      if (response?.data === undefined) {
        throw createError({
          statusCode: 502,
          message: 'Нет данных - poiskkino'
        })
      }

      return response.data
    },
    options
  )

  return {
    data,
    error,
    pending
  }
}
