import { unite } from '~/utils/text'

export function getUserFullname(fields: Profile) {
  return unite([fields.firstName, fields.lastName])
}

export function getUserAvatarAlt(fields: Profile) {
  const fullname = getUserFullname(fields)

  return `Фотография пользователя - ${fullname}`
}

export function getUserUploadAvatarPath(uid: string, fileName: string) {
  const extension = fileName.split('.').at(-1) || 'webp'

  return `/avatar/${uid}/${crypto.randomUUID()}.${extension}`
}
