import type { SelectItem } from '~/types/select.d'
import type { MovieGenresDto } from '~/types/poiskkino'

export function usePoiskKinoSharedFilterGenresOptions(list: Ref<MovieGenresDto[]>) {
  const options = computed(() => {
    const itemsWithDefault: SelectItem<string>[] = [
      {
        text: 'Все жанры',
        value: ''
      }
    ]

    return itemsWithDefault.concat(list.value.map(({ name }) => ({ value: name, text: name })))
  })

  return {
    options
  }
}
