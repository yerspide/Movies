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

const NEW_YEAR_START_DAY = 1 // Первый день месяца
const NEW_YEAR_START_MONTH = 12 // декабрь
const NEW_YEAR_END_MONTH = 1 // Заканчиваем в январе
const NEW_YEAR_END_DAY = 20 // Заканчиваем 20-го числа

export function newYearRange(date: Date) {
  const currentDay = date.getDate()
  const currentMonth = date.getMonth() + 1

  const isAvailableRange =
    (currentMonth >= NEW_YEAR_START_MONTH && currentDay >= NEW_YEAR_START_DAY) ||
    (currentMonth <= NEW_YEAR_END_MONTH && currentDay <= NEW_YEAR_END_DAY)

  return isAvailableRange
}
