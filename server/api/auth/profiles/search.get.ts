import { DB_KEYS } from '#shared/constants/db-keys'
import { SEARCH_STRING_MASKED_REGEXP } from '#shared/constants/regexp'
import { PROFILE_SEARCH_MAX_LENGTH, PROFILE_SEARCH_PAGE_SIZE } from '#shared/constants/search'
import { Length } from '#shared/types/enum'
import type { ProfileSearchRequest, ProfileSearchResponse } from '#shared/types/user'
import { serverSupabaseServiceRole, serverSupabaseUser } from '#supabase/server'

export default defineEventHandler(async (event): Promise<ProfileSearchResponse> => {
  const user = await serverSupabaseUser(event)

  if (!user) {
    throw createError({ statusCode: 500, message: 'Пользователь не найден' })
  }

  const query = getQuery<ProfileSearchRequest>(event)
  const searchFullName = query.searchFullName?.trim()
  const page = Number(query.page)

  if (
    !searchFullName
    || searchFullName.length < Length.TEXT
    || searchFullName.length > PROFILE_SEARCH_MAX_LENGTH

    || page < 1
    || page > 10_000
  ) {
    throw createError({ statusCode: 400, statusMessage: 'Некорректный поисковый запрос' })
  }

  const escapedSearch = searchFullName.replace(SEARCH_STRING_MASKED_REGEXP, '\\$&')
  const start = (page - 1) * PROFILE_SEARCH_PAGE_SIZE

  const supabase = serverSupabaseServiceRole<Database>(event)
  const { data, error } = await supabase
    .from(DB_KEYS.PROFILES)
    .select('uid, firstName, lastName, avatarUrl')
    .ilike('searchFullName', `%${escapedSearch}%`)
    .order('searchFullName', { ascending: true })
    // Запрашиваем еще одну строку, чтобы определить наличие следующей страницы.
    .range(start, start + PROFILE_SEARCH_PAGE_SIZE)

  if (error) {
    throw createError({ statusCode: 500, statusMessage: 'Не удалось выполнить поиск' })
  }

  const profilesWithUid = data.filter(
    (profile): profile is typeof profile & { uid: string } => profile.uid !== null
  )
  const profiles = profilesWithUid.slice(0, PROFILE_SEARCH_PAGE_SIZE)

  return {
    profiles,
    hasMore: data.length > PROFILE_SEARCH_PAGE_SIZE
  }
})
