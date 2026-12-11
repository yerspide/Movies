export type ImageSource = string | ArrayBuffer

export interface ImageFormData {
  file: File
  path: string
  oldUrl?: string | null
}
