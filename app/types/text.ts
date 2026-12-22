export enum SegmentType {
  TEXT = 'text',
  LINK = 'link'
}

export interface TextLinkType {
  type: typeof SegmentType.LINK
  text: string
  href: string
}

export interface TextType {
  type: typeof SegmentType.TEXT
  text: string
}

// Размечаем фрагменты явно, чтобы шаблон отличал обычный текст от безопасно собранной ссылки.
export type ParsedTextWithLinks =
  {
    type: typeof SegmentType.TEXT
    text: string
  }
  | {
    type: typeof SegmentType.LINK
    text: string
    href: string
  }
