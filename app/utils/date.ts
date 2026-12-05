export function getOnlyDate(date: string) {
  return new Date(date).toLocaleDateString('ru-RU')
}

export function getDatetimeAttr(date: string) {
  return new Date(date).toISOString()
}
