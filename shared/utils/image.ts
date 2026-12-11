import { AVATARS_STORAGE_PATH_START } from "#shared/constants/storage"

export function getRelativePathFromUrl(startUrl: string, url: string) {
  const regexp = new RegExp(`${startUrl}.*$`)

  return url.match(regexp)?.[0]
}

export function getRelativeAvatarPathFromUrl(url: string) {
  return getRelativePathFromUrl(AVATARS_STORAGE_PATH_START, url)
}
