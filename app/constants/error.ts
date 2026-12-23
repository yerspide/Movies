import type { ErrorStatusMessage } from '~/types/errors'

export const ERROR_MESSAGES: Record<ErrorStatusMessage, string> = {
  user_already_exists: 'Пользователь с таким email уже зарегистрирован',
  email_exists: 'Почта уже используется другим пользователем',
  weak_password: 'Пароль не проходит настройки сложности',
  over_request_rate_limit: 'Слишком много обращений, повторите попытку позже',
  email_address_invalid: 'Не корректный адрес почты',
  invalid_credentials: 'Неверный логин или пароль'
}

