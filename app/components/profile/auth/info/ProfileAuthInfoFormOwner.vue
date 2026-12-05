<!-- <script setup lang="ts">
import { useAuthFormRules } from '~/composables/auth/form-rules'

interface Props {
  firstName?: string
  lastName?: string
}
</script>

<template>
  <form>
    <div class="flex flex-wrap">
      <SharedInput
        v-model="form.password"
        label="Пароль"
        type="password"
        required
        :min-length="Length.PASSWORD"
        can-show-password
        :error="v$.password.$error"
        :error-text="getFirstErrorMessageFromField(v$.password)"
        @blur="v$.password.$touch()"
        @input="v$.password.$reset()"
      />
    </div>
  </form>
</template> -->
