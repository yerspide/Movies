export type ErrorStatusMessage =
  | 'user_already_exists'
  | 'email_exists'
  | 'weak_password'
  | 'over_request_rate_limit'
  | 'email_address_invalid'
  | 'invalid_credentials'

export interface FetchResponseError {
  statusCode: number
  fatal: boolean
  unhandled: boolean
  statusMessage?: ErrorStatusMessage
  cause?: unknown
}

export enum PictureValidateErrors {
  INVALID_SIZE,
  INVALID_EXTENSION
}
