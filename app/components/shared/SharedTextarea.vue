<script setup lang="ts" generic="T extends string">
import type { VueClassType } from '~/types'

interface Props {
  placeholder?: string
  inputId?: string
  required?: boolean
  error?: boolean
  inputClass?: VueClassType
  errorText?: string
  maxLength?: number
  minLength?: number
  maxRows?: number
  name?: string
  label?: string
  autocomplete?: 'on' | 'off'
  hasEmojiPicker?: boolean
}

const props = defineProps<Props>()

const emit = defineEmits<{
  blur: []
  focus: []
  input: []
}>()

const model = defineModel<T>('modelValue', {
  required: true
})

const id = props.inputId || useId()
const isFocused = ref(false)
const hasValue = computed(() => model.value.length > 0)
const errorId = `${id}-error`

function onBlur() {
  isFocused.value = false
  emit('blur')
}

function onFocus() {
  isFocused.value = true
  emit('focus')
}

function truncateMaxRows() {
  const rows = model.value.split('\n')
  if (props.maxRows && rows.length > props.maxRows) {
    model.value = rows.slice(0, props.maxRows).join('\n') as T
  }
}

function onInput() {
  if (props.maxRows) {
    truncateMaxRows()
  }

  emit('input')
}
</script>

<template>
  <div class="flex flex-col gap-0.5">
    <div
      class="tc-textarea-container relative"
      :class="{ 'has-label': label, error }"
    >
      <textarea
        :id
        v-model="model"
        :placeholder="label && !isFocused ? '' : placeholder"
        :required
        :name
        :maxlength="maxLength"
        :minlength="minLength"
        :autocomplete="autocomplete"
        :class="inputClass"
        :aria-invalid="error || undefined"
        :aria-describedby="error && errorText ? errorId : undefined"
        class="tc-textarea"
        @input="onInput"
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

      <span v-if="required" class="absolute top-2 right-2 block size-1 bg-red-700 rounded-full" />

      <LazySharedEmojiPicker
        v-if="hasEmojiPicker"
        v-model="model"
        class="w-fit mb-2 ml-auto mr-2"
      >
        <SharedButton
          theme="icon"
          type="button"
          class="block border border-gray-400 size-7 shrink-0 roundef-md justify-center rounded-md"
        >
          🙂
        </SharedButton>
      </LazySharedEmojiPicker>
    </div>

    <span
      v-if="error && errorText"
      :id="errorId"
      class="text-red-700 text-sm"
    >
      {{ errorText }}
    </span>
  </div>
</template>

<style lang="postcss" scoped>
.tc-textarea-container {
  position: relative;
  border: 1px solid var(--color-gray-500);
  border-radius: var(--radius-md);
  background-color: var(--color-gray-800);
  padding-top: 26px;
  color: var(--color-gray-60);

  .tc-textarea {
    display: block;
    width: 100%;
    border: 0;
    padding-top: 0 !important;
    background-color: transparent;
    color: inherit;
    resize: none;

    &::placeholder {
      color: var(--color-gray-400);
    }

    &:focus {
      outline: none;
    }

    &::-webkit-scrollbar {
      width: 6px;
    }

    &::-webkit-scrollbar-track {
      background: transparent;
    }

    &::-webkit-scrollbar-thumb {
      border-radius: var(--radius-xs);
      background-color: var(--color-gray-300);
    }
  }

  &.has-label {
    .tc-textarea {
      padding: 24px 10px 8px;
    }
  }

  .tc-label {
    position: absolute;
    top: 12px;
    left: 10px;
    color: var(--color-gray-400);
    pointer-events: none;
    transform: translateY(0);

    &.move-top {
      top: 4px;
    }
  }

  &.error {
    border-color: var(--color-red-700);

    .tc-textarea,
    .tc-label {
      color: var(--color-red-700);
    }

    .tc-textarea::placeholder {
      color: var(--color-red-700);
    }
  }
}
</style>
