<script setup lang="ts">
import { useAuthForm } from '~/composables/auth/form'
import type { AuthorizationForm } from '~/types/form.d'
import { getFirstErrorMessageFromField } from '~/utils/validate/rules'

interface Props {
  canCheckFilling?: boolean
}

const props = defineProps<Props>()

interface Emits {
  (e: 'submit:sign-up' | 'submit:sign-in', value: AuthorizationForm): void
  (e: 'form-fill', value: boolean): void
}

const emit = defineEmits<Emits>()

const { form, v$, mode, isAuthMode, isSomeFieldFilled, hasError, isRegMode, clearForm } = useAuthForm()

const linkText = computed(() => isRegMode.value ? 'Войти' : 'Регистрация')
const authText = computed(() => isRegMode.value ? 'Регистрация' : 'Авторизация')

function changeModeWithClean() {
  mode.value = isAuthMode.value ? 'reg' : 'auth'

  clearForm()
  v$.value.$reset()
}

function submitForm() {
  const event = isAuthMode.value ? 'submit:sign-in' : 'submit:sign-up'
  emit(event, form)
}

if (props.canCheckFilling) {
  watch(isSomeFieldFilled, (value) => {
    emit('form-fill', value)
  })
}
</script>

<template>
  <div class="relative overflow-hidden gap-3 p-4 rounded-xl bg-gray-700 max-md:rounded-none">
    <div class="relative z-2 flex flex-col gap-8 max-md:h-full">
      <div class="flex flex-col gap-2">
        <SharedVisualTransitionFade mode="out-in">
          <p :key="authText" class="text-2xl font-semibold text-center">
            {{ authText }}
          </p>
        </SharedVisualTransitionFade>

        <p class="text-sm text-center">
          Войдите в аккаунт чтобы пользоваться всеми возможностями
        </p>
      </div>

      <form class="w-150 flex flex-col max-md:size-full" @submit.prevent="submitForm">
        <SharedAccordion :active="isRegMode">
          <div class="flex flex-col gap-6 mb-6">
            <SharedInput
              v-model.trim="form.firstName"
              label="Имя"
              autocomplete="on"
              :min-length="Length.TEXT"
              :max-length="Length.MAX"
              :required="isRegMode"
              :error="v$.firstName.$error"
              :error-text="getFirstErrorMessageFromField(v$.firstName)"
              @blur="v$.firstName.$touch()"
              @input="v$.firstName.$reset()"
            />

            <SharedInput
              v-model.trim="form.lastName"
              label="Фамилия"
              autocomplete="on"
              :min-length="Length.TEXT"
              :max-length="Length.MAX"
              :required="isRegMode"
              :error="v$.lastName.$error"
              :error-text="getFirstErrorMessageFromField(v$.lastName)"
              @blur="v$.lastName.$touch()"
              @input="v$.lastName.$reset()"
            />
          </div>
        </SharedAccordion>

        <div class="flex flex-col gap-6 mb-6 max-md">
          <SharedInput
            v-model.trim="form.email"
            label="Электронный адрес"
            :min-length="Length.TEXT"
            :max-length="Length.MAX"
            required
            autocomplete="on"
            :error="v$.email.$error"
            :error-text="getFirstErrorMessageFromField(v$.email)"
            @blur="v$.email.$touch()"
            @input="v$.email.$reset()"
          />
          <SharedInput
            v-model="form.password"
            label="Пароль"
            type="password"
            required
            :min-length="Length.PASSWORD"
            can-show-password
            autocomplete="on"
            :error="v$.password.$error"
            :error-text="getFirstErrorMessageFromField(v$.password)"
            @blur="v$.password.$touch()"
            @input="v$.password.$reset()"
          />
        </div>

        <SharedButton
          type="submit"
          theme="blue"
          class="
            px-10 py-2 rounded-sm w-fit mx-auto max-md:w-full max-md:mt-auto max-md:py-3
            max-md:text-xl max-md:rounded-xl
          "
          aria-label="Войти в аккаунт"
          :disabled="hasError"
        >
          Войти
        </SharedButton>
      </form>

      <p class="flex gap-2 font-medium text-sm max-md:text-lg max-md:text-center">
        Впервые здесь?
        <SharedButton theme="link" @click="changeModeWithClean">
          {{ linkText }}
        </SharedButton>
      </p>
    </div>

    <SharedVisualSpot
      v-animate="{ delay: 500 }"
      bg-class="bg-blue-300"
      size-class="size-30"
      blur-class="blur-[120px]"
      class="absolute top-10 -left-10"
    />

    <SharedVisualSpot
      v-animate="{ delay: 500, animationName: 'fade-in-down' }"
      bg-class="bg-red-300"
      size-class="size-30"
      blur-class="blur-[120px]"
      class="absolute -bottom-10 right-0"
    />
  </div>
</template>
