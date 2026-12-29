<script setup lang="ts">
import { whenever } from '@vueuse/core'
import { useAuthFormRules } from '~/composables/auth/form-rules'
import type { ProfileUpdateOptions } from '#shared/types/user'
import { useVuelidate } from '@vuelidate/core'
import { cloneObject } from '~/utils'
import { getFirstErrorMessageFromField } from '~/utils/validate/rules'

interface Props {
  profile?: ProfileUpdateOptions | null
  loading?: boolean
}

const props = defineProps<Props>()

interface Emits {
  submit: [{ form: ProfileUpdateOptions, file?: File }]
}

const emit = defineEmits<Emits>()

const form = ref<ProfileUpdateOptions>({
  firstName: '',
  lastName: '',
  avatarUrl: '',
  about: ''
})

const { getRuleByKeys } = useAuthFormRules()
const formRules = getRuleByKeys(['firstName', 'lastName', 'about'])

const file = ref<File>()

const hasFormChanges = computed(() => {
  if (!props.profile) {
    return false
  }

  const fields: Array<keyof Pick<ProfileUpdateOptions, 'firstName' | 'lastName' | 'about'>> = [
    'firstName',
    'lastName',
    'about'
  ]

  return fields.some((field) => {
    const profileValue = field === 'about'
      ? props.profile?.about ?? ''
      : props.profile?.[field]

    return profileValue !== form.value[field]
  })
})

const isSaveActionEnabled = computed(() => {
  return !!props.profile && (!!file.value || hasFormChanges.value)
})

const v$ = useVuelidate(formRules, form)

const showLoading = computed(() => !props.profile || props.loading)

function onSubmit() {
  emit('submit', {
    form: form.value,
    file: file.value
  })
}

whenever(() => props.profile, (actualData) => {
  const clonedData = cloneObject(actualData)

  form.value = {
    firstName: clonedData.firstName,
    lastName: clonedData.lastName,
    about: clonedData.about ?? '',
    avatarUrl: clonedData.avatarUrl
  }
}, { immediate: true, once: true })
</script>

<template>
  <div>
    <form class="flex flex-col gap-7" @submit.prevent="onSubmit">
      <div class="grid items-start grid-cols-[222px_1fr] gap-8 max-lg:justify-items-center max-lg:grid-cols-1">
        <div class="flex w-fit flex-col items-center gap-3">
          <div class="rounded-2xl border border-white/10 bg-gray-950/60 p-1.5">
            <ProfileSharedAvatar
              :avatar-url="form?.avatarUrl"
              alt="Фотография пользователя"
              can-edit
              width="208"
              height="208"
              avatar-sizes="208px"
              icon-class="text-8xl"
              size-class="size-52"
              :loading="showLoading"
              rounded-class="rounded-2xl"
              edit-button-class="size-10 rounded-xl absolute bottom-4 right-4"
              can-show-image-in-modal
              @upload-file="file = $event"
            />
          </div>

          <SharedSkeleton :loading>
            <template #skeleton="{ skeletonClass }">
              <div class="flex flex-col gap-2 mt-2 max-lg:gap-3.5">
                <div v-for="i in 2" :key="i" class="h-2 w-40 rounded-full" :class="skeletonClass" />
              </div>
            </template>

            <p class="max-w-52 text-center text-xs leading-5 text-gray-500">
              Нажмите на значок загрузки, чтобы выбрать новое фото профиля.
            </p>
          </SharedSkeleton>
        </div>

        <div class="flex w-full min-w-0 flex-col gap-5">
          <div class="grid gap-5 sm:grid-cols-2">
            <SharedSkeleton :loading="showLoading">
              <template #skeleton="{ skeletonClass }">
                <div class="h-12.5 w-full rounded-md" :class="skeletonClass" />
              </template>

              <SharedInput
                v-model.trim="form.firstName"
                label="Имя"
                autocomplete="on"
                :min-length="Length.TEXT"
                :max-length="Length.MAX"
                required
                :error="v$.firstName.$error"
                :error-text="getFirstErrorMessageFromField(v$.firstName)"
                @blur="v$.firstName.$touch()"
                @input="v$.firstName.$reset()"
              />
            </SharedSkeleton>

            <SharedSkeleton :loading="showLoading">
              <template #skeleton="{ skeletonClass }">
                <div class="h-12.5 w-full rounded-md" :class="skeletonClass" />
              </template>

              <SharedInput
                v-model.trim="form.lastName"
                label="Фамилия"
                autocomplete="on"
                :min-length="Length.TEXT"
                :max-length="Length.MAX"
                required
                :error="v$.lastName?.$error"
                :error-text="getFirstErrorMessageFromField(v$.lastName)"
                @blur="v$.lastName.$touch()"
                @input="v$.lastName.$reset()"
              />
            </SharedSkeleton>
          </div>

          <SharedSkeleton :loading="showLoading">
            <template #skeleton="{ skeletonClass }">
              <div class="h-52 w-full rounded-md" :class="skeletonClass" />
            </template>

            <SharedTextarea
              v-model.trim="form.about!"
              label="Расскажите о себе"
              :min-length="Length.TEXT"
              :max-length="Length.TEXTAREA"
              has-emoji-picker
              input-class="h-36"
              :max-rows="15"
              :error="v$.about.$error"
              :error-text="getFirstErrorMessageFromField(v$.about)"
              @input="v$.about.$reset()"
              @blur="v$.about.$touch()"
            />
          </SharedSkeleton>

          <SharedSkeleton :loading="showLoading">
            <template #skeleton="{ skeletonClass }">
              <div class="rounded-xl h-12 w-full" :class="skeletonClass" />
            </template>

            <SharedButton
              type="submit"
              theme="blue"
              :disabled="!isSaveActionEnabled"
              class="rounded-xl p-3 justify-center font-semibold"
            >
              {{ isSaveActionEnabled ? 'Сохранить изменения' : 'Изменений нет' }}
            </SharedButton>
          </SharedSkeleton>
        </div>
      </div>
    </form>
  </div>
</template>
