import type { SelectItem } from '~/types/select.d'
import type { MovieGenresDto } from '~/types/poiskkino'
import { getFirstLetterUppercase } from '~/utils/text'

export function usePoiskKinoSharedFilterGenresOptions(list: Ref<MovieGenresDto[]>) {
  const options = computed(() => {
    const itemsWithDefault: SelectItem<string>[] = [
      {
        text: 'Все жанры',
        value: ''
      }
    ]

    const joinedItems = itemsWithDefault.concat(list.value.map(({ name }) => ({ value: name, text: name })))

    return joinedItems.map((item) => ({ text: getFirstLetterUppercase(item.text), value: item.value }))
  })

  return {
    options
  }
}
