<script setup lang="ts">
import EmojiPicker from 'vue3-emoji-picker'

import { EMOJI_PICKER_LOCALIZED, EXCLUDED_EMOJIS, EMOJIS_AVAILABLE_CATEGORIES } from '~/constants/emoji'

const model = defineModel<string>({
  required: true
})
</script>

<template>
  <SharedDropdown
    :show-triggers="['focus','click', 'hover']"
    :hide-triggers="['click', 'hover']"
    :popper-triggers="['hover']"
    placement="top-end"
    popper-class="tc-emoji-dropdown"
  >
    <template #default>
      <slot />
    </template>

    <template #popper>
      <EmojiPicker
        set="native"
        theme="dark"
        disable-skin-tones
        :categories="EMOJIS_AVAILABLE_CATEGORIES"
        :exclude-emojis="EXCLUDED_EMOJIS"
        :i18n="EMOJI_PICKER_LOCALIZED"
        preview-position="none"
        @select="model += $event.native"
      />
    </template>
  </SharedDropdown>
</template>

<style lang="postcss">
@import 'vue3-emoji-picker/css';
</style>
