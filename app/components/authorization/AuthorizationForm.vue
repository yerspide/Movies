<script setup lang="ts">
import { useAuthForm } from '~/composables/auth/form'
import type { AuthorizationForm } from '~/types/form.d'
import { getFirstErrorMessageFromField } from '~/utils/validate/rules'
import { useAuthAuthorizationText } from '~/composables/auth/authorization-text'

interface Props {
  canCheckFilling?: boolean
}

const props = defineProps<Props>()

interface Emits {
  (e: 'submit:sign-up' | 'submit:sign-in', value: AuthorizationForm): void
  (e: 'form-fill'): void
}

const emit = defineEmits<Emits>()

const { form, v$, mode, isAuthMode, isSomeFieldFilled, hasError, isRegMode, clearForm } = useAuthForm()

const {
  linkText,
  authText,
  introText,
  submitText,
  switchPrompt
} = useAuthAuthorizationText(isRegMode)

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
  watch(isSomeFieldFilled, () => emit('form-fill'))
}
</script>

<template>
  <div
    class="
      relative w-full overflow-hidden rounded-2xl border border-white/10 bg-gray-900/80 p-7 max-sm:p-5
    "
  >
    <div class="relative z-2 flex flex-col gap-7">
      <div class="flex flex-col gap-3">
        <SharedVisualTransitionFade mode="out-in">
          <h2 :key="authText" class="text-3xl font-bold tracking-tight text-white max-sm:text-2xl">
            {{ authText }}
          </h2>
        </SharedVisualTransitionFade>

        <SharedVisualTransitionFade mode="out-in">
          <p :key="introText" class="text-sm leading-6 text-gray-400">
            {{ introText }}
          </p>
        </SharedVisualTransitionFade>
      </div>

      <form class="flex w-full flex-col" @submit.prevent="submitForm">
        <SharedAccordion :active="isRegMode">
          <div class="mb-6 flex flex-col gap-5">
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

        <div class="mb-6 flex flex-col gap-5">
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
          theme="cyan"
          class="mt-1 w-full justify-center rounded-xl px-5 py-3.5 text-base font-semibold"
          :aria-label="submitText"
          :disabled="hasError"
        >
          {{ submitText }}
        </SharedButton>
      </form>

      <p
        class="
          flex flex-wrap items-center justify-center gap-2 border-t border-white/10 pt-5 text-sm text-gray-400
        "
      >
        {{ switchPrompt }}
        <SharedButton
          theme="link"
          class="font-semibold text-cyan-300 transition-colors hover:text-cyan-200"
          @click="changeModeWithClean"
        >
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
