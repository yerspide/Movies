export function authUploadImage(body: FormData) {
  return $fetch<string>('/api/auth/upload-image', { method: 'POST', body })
}
