import { LINK_FROM_TEXT_REGEXP } from '#shared/constants/regexp'
import type { ParsedTextWithLinks } from '~/types/text'
import { SegmentType } from '~/types/text'

export function getAbsoluteUrl(href: string, absolutePath: string) {
  return isAbsoluteUrl(href) ? href : new URL(href, absolutePath).toString()
}

function isAbsoluteUrl(href: string) {
  try {
    new URL(href)
    return true
  } catch {
    return false
  }
}

export function getTextPartsWithLinks(text: string, absolutePath: string): ParsedTextWithLinks[] {
  const segments = text.split(LINK_FROM_TEXT_REGEXP)
  const parts: ParsedTextWithLinks[] = []
  let index = 0

  while (index < segments.length) {
    const textSegment = segments[index]

    if (textSegment) {
      parts.push({
        type: SegmentType.TEXT,
        text: textSegment
      })
    }

    const href = segments[index + 1]
    const linkText = segments[index + 2]

    // Проверяем что есть href и есть текст внутри ссылки
    if (href && linkText !== undefined) {
      parts.push({
        type: SegmentType.LINK,
        text: linkText,
        href: getAbsoluteUrl(href, absolutePath)
      })
      index += 3 // Пропускаем выбранный сегмент вида [<a>, текст, </a>] так как уже сформировали
    } else {
      index += 1 // Если это текст переходим к следующему сегменту, ищем ссылку
    }
  }

  return parts
}
