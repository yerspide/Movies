<script setup lang="ts" generic="T extends string">
import type { SelectItem } from '~/types/select.d'
import type { VueClassType } from '~/types'

interface Props {
  options: SelectItem<T>[]
  hasCaret?: boolean
  popperMaxHeightClass?: string
  popperClass?: VueClassType
}

const props = withDefaults(defineProps<Props>(), {
  popperMaxHeightClass: 'max-h-65',
  popperClass: ''
})

const model = defineModel<T>({
  required: true
})

const activeOption = computed(() => props.options.find(item => item.value === model.value))

const isPopperDisabled = computed(() => props.options?.length === 1)

function onSelect(value: T, hideCallback: () => void) {
  model.value = value
  hideCallback()
}
</script>

<template>
  <SharedDropdown
    :show-triggers="['hover', 'focus','click']"
    :hide-triggers="['click', 'hover']"
    :popper-triggers="['hover']"
    placement="bottom"
    :delay="{ hide: 100, show: 0 }"
    :disabled="isPopperDisabled"
    strategy="fixed"
  >
    <template #default>
      <slot name="button">
        <VTooltip :disabled="!isPopperDisabled">
          <template #popper>
            Список состоит из одного элемента
          </template>

          <SharedSelectButton
            :text="activeOption?.text"
            :disabled="isPopperDisabled"
            :has-caret="hasCaret && !isPopperDisabled"
            class="w-full"
          />
        </VTooltip>
      </slot>
    </template>

    <template #popper="{ hide }">
      <div
        role="listbox"
        class="
          tc-scrollbar-thin-custom flex w-70 flex-col gap-1 border border-white/10
          bg-gray-700 p-2 overflow-auto
        "
        :class="[popperClass, popperMaxHeightClass]"
      >
        <SharedSelectOption
          v-for="option in options"
          :key="option.value"
          :text="option.text"
          :active="activeOption?.value === option.value"
          class="w-full"
          @click="onSelect(option.value, hide)"
        />
      </div>
    </template>
  </SharedDropdown>
</template>
