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
  <div class="w-80 overflow-hidden border border-white/10 bg-gray-950 text-white">
    <div class="border-b border-white/8 p-2">
      <div class="flex flex-col border border-white/10 rounded-xl p-3 gap-1">
        <p class="text-sm text-cyan-300">
          Ваш аккаунт
        </p>
        <div class="flex flex-col gap-2 min-w-0">
          <p :title="fullName" class="truncate font-semibold text-white">
            {{ fullName }}
          </p>

          <div class="flex flex-col gap-1">
            <p :title="email" class="truncate text-xs text-gray-400">
              Почта: <span :title="email">{{ email }}</span>
            </p>

            <p v-if="dateOptions" class="text-xs text-gray-400">
              На сайте с
              <time :datetime="dateOptions.attr">{{ dateOptions.value }}</time>
            </p>
          </div>
        </div>
      </div>

    </div>

    <div class="p-2 flex flex-col gap-1">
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
    </div>

    <div class="border-t border-white/8 p-2">
      <SharedMenuButtonItem
        custom-icon-name="custom:logout"
        text="Выйти из аккаунта"
        variant="danger"
        @click="onSignOut"
      />
    </div>
  </div>
</template>
