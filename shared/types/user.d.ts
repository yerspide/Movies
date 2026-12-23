export interface UserSignInfo {
  password: string
  email: string
}

export interface UserBaseInfo extends UserSignInfo {
  firstName: string
  lastName: string
}

export interface UserMainInfo {
  email: string
  uid: string
}

export interface Profile extends Omit<UserBaseInfo, 'password'> {
  uid: string | null
  avatarUrl: string | null
  about: string | null
  favoriteMovieIds: number[]
  searchFullName: string
  /*
    Поле которое supabase ставит автоматически
  */
  created_at: string
}

export interface AuthUserToken {
  access_token: string
  refresh_token: string
}

export interface ProfileRequestUid {
  uid: string
}

export type ProfileUpdateOptions = Omit<Profile, 'created_at' | 'uid' | 'email'>
