import { CINEMA_SEARCH_PATH, MOVIES_PATH, ROOT_PATH, SERIALS_PATH } from '~/constants/routes'

export const MOVIES_PAGES_LIST = [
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
}].concat(MOVIES_PAGES_LIST)
