import { ROOT_PATH, CINEMA_SEARCH_PATH, MOVIES_PATH, SERIALS_PATH } from '~/constants/routes'

export const PAGES_LIST = [
  {
    id: 1,
    name: 'Фильмы',
    path: MOVIES_PATH
  },
  {
    id: 2,
    name: 'Сериалы',
    path: SERIALS_PATH
  },
  {
    id: 3,
    name: 'Поиск',
    path: CINEMA_SEARCH_PATH
  }
]

export const FOOTER_PAGES_LIST = [{
  id: 0,
  name: 'Главная',
  path: ROOT_PATH
}].concat(PAGES_LIST)
