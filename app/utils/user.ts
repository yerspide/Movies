import { unite } from '~/utils/text'
import { AVATARS_STORAGE_PATH_START } from '#shared/constants/storage'

export function getUserFullname(fields: Pick<Profile, 'firstName' | 'lastName'>) {
  return unite([fields.firstName, fields.lastName])
}

export function getUserAvatarAlt(fields: Profile) {
  const fullname = getUserFullname(fields)

  return `Фотография пользователя - ${fullname}`
}

export function getUserUploadAvatarPath(uid: string, fileName: string) {
  const extension = fileName.split('.').at(-1) || 'webp'

  return `${AVATARS_STORAGE_PATH_START}/${uid}/${crypto.randomUUID()}.${extension}`
}

