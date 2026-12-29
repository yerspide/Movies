import { LOGIN_PATH, MOVIES_PATH, PROFILE_PATH, SERIALS_PATH } from '~/constants/routes'
import { useAuthUser } from '~/composables/auth/user'
import type { PageCardItem } from '~/types/page-cards'

export function usePoiskkinoSharedInfoFeatures() {
  const { isLoggedIn, userBaseInfo } = useAuthUser()

  const profilePath = computed(() =>
    userBaseInfo.value?.uid ? `${PROFILE_PATH}/${userBaseInfo.value.uid}` : LOGIN_PATH
  )

  const featuresList = computed<PageCardItem[]>(() => [
    {
      id: 1,
      category: 'Каталог',
      title: 'От первой идеи — к фильму',
      description: 'Подбирайте фильмы по году, рейтингу и жанру. Открывайте подробные страницы с описанием и актерами.',
      to: MOVIES_PATH,
      link: 'Исследовать фильмы',
      accentClass: 'bg-cyan-400/15'
    },
    {
      id: 2,
      category: 'Сериалы',
      title: 'Найдите историю надолго',
      description: 'Изучайте сериалы, их сезоны, рейтинги и тех, кто работал над их созданием.',
      to: SERIALS_PATH,
      link: 'Перейти к сериалам',
      accentClass: 'bg-violet-400/15'
    },
    {
      id: 3,
      category: 'Ваш аккаунт',
      title: 'Свой профиль — личное пространство',
      description: 'Создайте аккаунт и возвращайтесь к подборкам любимых фильмов.',
      to: profilePath.value,
      link: isLoggedIn.value ? 'Открыть профиль' : 'Войти или зарегистрироваться',
      accentClass: 'bg-amber-300/15'
    }
  ])

  return featuresList
}
