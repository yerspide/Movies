<script setup lang="ts">
import { PROFILE_SETTINGS_PATH, PROFILE_PATH, ROOT_PATH } from '~/constants/routes'
import { useAuthUser } from '~/composables/auth/user'
import type { DateTextOptions } from '~/types/date.d'

interface Props {
  fullName: string
  email?: string
  dateOptions: DateTextOptions | null
  hide?: () => void
}

const props = defineProps<Props>()

interface Emits {
  'sign-out': []
}

const emit = defineEmits<Emits>()

const route = useRoute()

const { userBaseInfo } = useAuthUser()

const currentUserUid = userBaseInfo.value?.uid

watch(route, () => props.hide?.())

function onSignOut() {
  emit('sign-out')
  props.hide?.()
}
</script>

<template>
  <div class="p-3 text-white w-70 flex flex-col gap-4">
    <div class="flex flex-col gap-1">
      <p :title="fullName" class="truncate text-xl text-center">
        {{ fullName }}
      </p>

      <p class="truncate text-sm text-gray-200">
        Почта: <span :title="email">{{ email }}</span>
      </p>

      <p v-if="dateOptions" class="text-gray-200 text-sm">
        Дата регистрации: <time :datetime="dateOptions.attr">{{ dateOptions.value }}</time>
      </p>
    </div>

    <div class="flex flex-col gap-2">
      <SharedMenuButtonItem
        :to="ROOT_PATH"
        custom-icon-name="custom:grid"
        text="На главную"
      />

      <SharedMenuButtonItem
        :to="`${PROFILE_PATH}/${currentUserUid}`"
        custom-icon-name="custom:user"
        text="Мой профиль"
      />

      <SharedMenuButtonItem
        :to="PROFILE_SETTINGS_PATH"
        custom-icon-name="custom:settings"
        text="Настройки"
      />

      <SharedMenuButtonItem
        custom-icon-name="custom:logout"
        text="Выйти из аккаунта"
        @click="onSignOut"
      />
    </div>
  </div>
</template>
