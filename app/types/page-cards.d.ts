import type { RouteLocationRaw } from "vue-router"

export interface PageCardItem {
  id: number
  category?: string
  iconName?: string
  title: string,
  description: string,
  to: RouteLocationRaw,
  link: string,
  accentClass: string
}
