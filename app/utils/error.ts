import type { FetchResponseError } from '~/types/errors'

export function isFetchResponseError(error: unknown): error is FetchResponseError {
  return error !== null && typeof error === 'object' && 'statusCode' in error
}
