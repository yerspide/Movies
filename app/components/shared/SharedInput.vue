<script lang="ts" setup generic="T extends string">
import type { VueClassType } from "~/types/index"

interface Props {
  placeholder?: string
  type?: string
  inputId?: string
  required?: boolean
  error?: boolean
  inputClass?: VueClassType
  errorText?: string
  maxLength?: number
  minLength?: number
  isSearch?: boolean
  name?: string
  label?: string
  autocomplete?: 'on' | 'off'
  canShowPassword?: boolean
}

const props = defineProps<Props>()

const emit = defineEmits<{
  blur: [],
  focus: []
  input: [e: InputEvent]
}>()

const model = defineModel<T>("modelValue", {
  required: true,
})

const inputRef = ref<HTMLInputElement>()

const id = props.inputId || useId()
const isFocused = ref(false)
const hasValue = computed(() => model.value.length)

const isPasswordShown = ref(false)

function toggleInputPasswordType() {
  if(!props.canShowPassword) {
    return
  }

  if (inputRef.value?.type === 'password') {
    inputRef.value.type = 'text'
  } else {
    inputRef.value!.type = 'password'
  }

  isPasswordShown.value = inputRef.value?.type === 'text'
}

function onBlur() {
  isFocused.value = false
  emit('blur')
}

function onFocus() {
  isFocused.value = true
  emit('focus')
}
</script>

<template>
  <div class="flex flex-col gap-0.5">
    <div
      class="tc-input-container relative"
      :class="{ 'has-label': label, error }"
    >
      <input
        :id
        ref="inputRef"
        v-model="model"
        :placeholder="label && !isFocused ? '' : placeholder"
        :type
        :required
        :name
        :maxlength="maxLength"
        :minlength="minLength"
        :autocomplete="autocomplete"
        :class="inputClass"
        :aria-invalid="error || undefined"
        class="tc-input grow"
        @input="emit('input', $event)"
        @focus="onFocus"
        @blur="onBlur"
      />

      <label
        v-if="label"
        :for="id"
        class="tc-label duration-200 transition-[top]"
        :class="{ 'move-top': hasValue || isFocused }"
      >
        {{ label }}
      </label>

      <div v-if="$slots.icon" class="pr-3">
        <slot name="icon" :is-focused="isFocused" />
      </div>

      <button
        v-if="canShowPassword && type === 'password'"
        type="button"
        class="tc-input--toggle-password h-fit cursor-pointer text-xl w-7 shrink-0 mr-2 mt-1"
        @click.prevent="toggleInputPasswordType"
      >
        <SharedVisualTransitionFade mode="out-in">
          <Icon
            v-if="isPasswordShown"
            key="open"
            name="custom:eye-off"
          />
          <Icon
            v-else
            key="close"
            name="custom:eye"
          />
        </SharedVisualTransitionFade>
      </button>

      <span v-if="required" class="absolute top-2 right-2 block size-1 bg-red-700 rounded-full" />
    </div>

    <span
      v-if="error && errorText"
      class="text-red-700 text-sm w-fit"
    >
      {{ errorText }}
    </span>
  </div>
</template>

<style lang="postcss" scoped>
.tc-input-container {
  position: relative;
  display: flex;
  align-items: center;
  border: 1px solid var(--color-gray-500);
  border-radius: var(--radius-md);
  background-color: var(--color-gray-800);
  color: var(--color-gray-60);
  transition: border-color 200ms ease;

  .tc-input {
    display: block;
    width: 100%;
    padding: 6px 10px;
    border: 0;
    background-color: transparent;
    color: inherit;

    &::placeholder {
      color: var(--color-gray-400);
    }

    &:focus {
      outline: none;
    }

    &--toggle-password {
      margin-right:10px;
    }

    &:-webkit-autofill,
    &:-webkit-autofill:hover,
    &:-webkit-autofill:focus,
    &:-webkit-autofill:active {
      -webkit-box-shadow: 0 0 0 1000px var(--color-gray-900) inset;
      -webkit-text-fill-color: var(--color-gray-100);
      caret-color: var(--color-gray-100);
      border-radius: var(--radius-md);
    }
  }

  &.has-label {
    .tc-input {
      min-height: 48px;
      padding: 18px 10px 4px;
    }
  }

  .tc-label {
    position: absolute;
    top: 50%;
    left: 10px;
    color: var(--color-gray-400);
    pointer-events: none;
    transform: translateY(-50%);

    &.move-top {
      top: 20%;
    }
  }


  &.error {
    border-color: var(--color-red-700);

    .tc-input {
      color: var(--color-red-700);

      &::placeholder {
        color: var(--color-red-700);
      }
    }

    .tc-label {
      color: var(--color-red-700);
    }
  }
}
</style>
