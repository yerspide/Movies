import { unite } from '~/utils/text'

export function getUserFullname(fields: Profile) {
  return unite([fields.firstName, fields.lastName])
}

export function getUserAvatarAlt(fields: Profile) {
  const fullname = getUserFullname(fields)

  return `Фотография пользователя - ${fullname}`
}
