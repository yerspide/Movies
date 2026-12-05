<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'
import { useAuthUser } from '~/composables/auth/user'
import { LOGIN_PATH } from '~/constants/routes'

interface Props {
  fallbackTo: RouteLocationRaw
}

const props = defineProps<Props>()

const { isLoggedIn } = useAuthUser()

const link = computed(() => isLoggedIn.value ? props.fallbackTo : LOGIN_PATH)
</script>

<template>
  <NuxtLink :to="link">
    <slot :link />
  </NuxtLink>
</template>
