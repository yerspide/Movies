export function authUploadImageApi(body: FormData) {
  return $fetch<{ url: string }>('/api/auth/upload-image', { method: 'POST', body })
}
