<script setup lang="ts">
import { whenever } from '@vueuse/core'
import { useAuthFormRules } from '~/composables/auth/form-rules'
import type { ProfileUpdateOptions } from '#shared/types/user'
import { useVuelidate } from '@vuelidate/core'
import { cloneObject, isObjectEqual } from '~/utils'
import { getFirstErrorMessageFromField } from '~/utils/validate/rules'
import { useSharedImage } from '~/composables/shared/image'
import { useAuthUser } from '~/composables/auth/user'
import { getUserUploadAvatarPath } from '~/utils/user'

interface Props {
  profile?: ProfileUpdateOptions | null
  loading?: boolean
}

const props = defineProps<Props>()

const form = ref<ProfileUpdateOptions>({
  firstName: '',
  lastName: '',
  avatarUrl: '',
  about: ''
})

const { userBaseInfo } = useAuthUser()

const { uploadImage } = useSharedImage()

function onUploadImage(file: File) {
  const path = getUserUploadAvatarPath(userBaseInfo.value!.uid, file.name)

  uploadImage({ path, file })
}

const { getRuleByKeys } = useAuthFormRules()
const formRules = getRuleByKeys(['firstName', 'lastName', 'about'])

const v$ = useVuelidate(formRules, form)

const isSaveActionDisabled = computed(() => props.profile && isObjectEqual(props.profile, form.value))

const showLoading = computed(() => !props.profile || props.loading)

whenever(() => props.profile, (actualData) => {
  form.value = cloneObject({ ...actualData, about: '' })
}, { immediate: true, once: true })
</script>

<template>
  <div class="grid grid-cols-5 gap-10 justify-between max-xl:flex max-xl:flex-col">
    <form class="flex flex-col col-span-3" @submit.prevent>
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
            @upload-file="onUploadImage"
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
              v-model="form.about!"
              label="Расскажите о себе"
              :min-length="Length.TEXT"
              :max-length="Length.TEXTAREA"
              has-emoji-picker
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
