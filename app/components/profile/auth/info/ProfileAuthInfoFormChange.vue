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

const isSaveActionDisabled = computed(() => {
  if (!props.profile) {
    return false
  }

  const formKeys = Object.keys(form.value) as Array<keyof ProfileUpdateOptions>
  // Разрешаем сохранение в случае загруженного файла или изменение одного из полей формы
  return !!file.value || formKeys.every((key) => props.profile![key] === form.value[key])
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
  <div class="grid grid-cols-5 gap-10 justify-between max-xl:flex max-xl:flex-col">
    <form class="flex flex-col col-span-3" @submit.prevent="onSubmit">
      <div class="flex gap-10 max-lg:flex-col max-lg:items-center">
        <div class="flex flex-col gap-1">
          <ProfileSharedAvatar
            :avatar-url="form?.avatarUrl"
            alt="Фотография пользователя"
            can-edit
            width="312"
            height="312"
            avatar-sizes="312px"
            icon-class-size="text-8xl"
            size-class="size-72"
            :loading="showLoading"
            rounded-class="rounded-2xl"
            edit-button-class="size-10 text-2xl rounded-sm absolute bottom-5 right-5"
            @upload-file="file = $event"
          />

          <p class="text-sm text-center">
            Фото вашего профиля
          </p>
        </div>

        <div class="flex flex-col gap-10 grow max-lg:self-stretch">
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

          <SharedSkeleton :loading="showLoading">
            <template #skeleton="{ skeletonClass }">
              <div class="h-35 w-full rounded-md" :class="skeletonClass" />
            </template>

            <SharedTextarea
              v-model.trim="form.about!"
              label="Расскажите о себе"
              :min-length="Length.TEXT"
              :max-length="Length.TEXTAREA"
              has-emoji-picker
              input-class="h-40"
              :max-rows="15"
              :error="v$.about.$error"
              :error-text="getFirstErrorMessageFromField(v$.about)"
              @input="v$.about.$reset()"
              @blur="v$.about.$touch()"
            />
          </SharedSkeleton>

          <SharedSkeleton :loading="showLoading">
            <template #skeleton="{ skeletonClass }">
              <div class="rounded-md h-12 w-full" :class="skeletonClass" />
            </template>

            <SharedButton
              type="submit"
              theme="blue"
              :disabled="isSaveActionDisabled"
              class="rounded-md p-3 justify-center"
            >
              Сохранить
            </SharedButton>
          </SharedSkeleton>
        </div>
      </div>
    </form>

    <SharedSkeleton :loading="showLoading">
      <template #skeleton="{ skeletonClass }">
        <div class="rounded-xl col-span-2" :class="skeletonClass" />
      </template>
      <ProfileAuthInfoFormHint v-animate="{ duration: 500 }" class="rounded-xl" />
    </SharedSkeleton>
  </div>
</template>
