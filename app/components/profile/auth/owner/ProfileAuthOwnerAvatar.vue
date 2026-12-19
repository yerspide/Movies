<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useAuthCurrentUserProfileStore } from '~/store/auth/current-user-profile'
import { useAuthUser } from "~/composables/auth/user"
import { LOGIN_PATH } from '~/constants/routes'
import { useSharedRequest } from '~/composables/shared/request'
import { useAuthProfileGetters } from '~/composables/auth/profile/getters'

const { onRequest } = useSharedRequest()

const authCurrentUserProfileStore = useAuthCurrentUserProfileStore()
const { profile, loading } = storeToRefs(authCurrentUserProfileStore)

const { userFullname, avatarAlt, dateOfCreateOptions } = useAuthProfileGetters(computed(() => profile.value))

const { signOut } = useAuthUser()

function onSignOut() {
  onRequest(async () => {
    await signOut()
    await navigateTo(LOGIN_PATH)
  })
}
</script>

<template>
  <SharedDropdown
    :show-triggers="['focus','click', 'hover']"
    :hide-triggers="['click', 'hover']"
    :popper-triggers="['hover']"
    placement="bottom-end"
    strategy="fixed"
  >
    <button class="block cursor-pointer" type="button">
      <ProfileSharedAvatar
        :avatar-url="profile?.avatarUrl"
        :alt="avatarAlt"
        width="40"
        height="40"
        avatar-sizes="40px"
        size-class="size-10"
        icon-class-size="text-xl"
        :loading
        rounded-class="rounded-full"
      />
    </button>

    <template #popper="{ hide }">
      <ProfileAuthOwnerAvatarMenu
        :full-name="userFullname"
        :email="profile?.email"
        :date-options="dateOfCreateOptions"
        :hide
        @sign-out="onSignOut"
      />
    </template>
  </SharedDropdown>
</template>
