import type { I18nInput } from 'vue3-emoji-picker'
import type { EmojiCategories } from '~/types/emoji.d'

export const EMOJI_PICKER_LOCALIZED: I18nInput & { categories: Record<EmojiCategories, string> } = {
  search: 'Поиск смайлика',
  noResults: 'Смайлик не найден, попробуйте другой вариант поиска',
  skinTone: 'Выбрать тон',
  categories: {
    smileys_people: 'Улыбки и люди',
    animals_nature: 'Животные и природа',
    activities: 'Активности',
    food_drink: 'Еда и напитки',
    travel_places: 'Путешествия и места',
    objects: 'Объекты',
    symbols: 'Символы'
  }
}

export const EMOJIS_AVAILABLE_CATEGORIES: EmojiCategories[] = [
  'smileys_people',
  'animals_nature',
  'activities',
  'travel_places',
  'objects',
  'symbols'
]

export const EXCLUDED_EMOJIS = [
  '1fac3', //                                      "🫃"
  '1fac4', //                                      "🫄"
  '1f595', //                                      "🖕"
  '1f4a9', //                                      "💩"
  '1f491', //                                      "💑"
  '1f48f', //                                      "💏"
  '1f468-200d-2764-fe0f-200d-1f48b-200d-1f468', // "👨‍❤️‍💋‍👨"
  '1f468-200d-2764-fe0f-200d-1f468', //            "👨‍❤️‍👨"
  '1f469-200d-2764-fe0f-200d-1f48b-200d-1f469', // "👩‍❤️‍💋‍👩"
  '1f469-200d-2764-fe0f-200d-1f469' //             "👩‍❤️‍👩"
] // Убираем лишние смайлики
