import type { Profile } from "#shared/types/user"
import type { DateTextOptions } from '~/types/date.d'

export function useAuthProfileGetters(profile: ComputedRef<Profile | null>) {
  const userFullname = computed(() => (profile.value ? getUserFullname(profile.value) : ''))
  const avatarAlt = computed(() => (profile.value ? getUserAvatarAlt(profile.value) : ''))

  const dateOfCreateOptions = computed<DateTextOptions | null>(() => {
      const date = profile.value?.created_at

      if (date) {
        return {
          attr: getDatetimeAttr(date),
          value: getOnlyDate(date)
        }
      }

      return null
    })

  return {
    userFullname,
    dateOfCreateOptions,
    avatarAlt
  }
}
