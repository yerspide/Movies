export function getOnlyDate(date: string) {
  return new Date(date).toLocaleDateString('ru-RU')
}

export function getDatetimeAttr(date: string) {
  return new Date(date).toISOString()
}

export function getRuDateFormatted(date: string) {
  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(new Date(date))
}
