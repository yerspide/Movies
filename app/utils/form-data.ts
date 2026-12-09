export function getFormData<T extends object>(fields: T): FormData {
  const formData = new FormData()
  for (const [key, value] of Object.entries(fields)) {
    formData.append(key, value as string | Blob)
  }
  return formData
}
