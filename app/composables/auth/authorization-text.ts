export function useAuthAuthorizationText(isRegMode: ComputedRef<boolean>) {
  const linkText = computed(() => isRegMode.value ? 'Войти' : 'Регистрация')
  const authText = computed(() => isRegMode.value ? 'Регистрация' : 'Авторизация')
  const introText = computed(() =>
    isRegMode.value
      ? 'Создайте аккаунт, чтобы открыть все возможности'
      : 'Войдите в аккаунт и продолжите знакомство с кино'
  )
  const submitText = computed(() => isRegMode.value ? 'Создать аккаунт' : 'Войти')
  const switchPrompt = computed(() => isRegMode.value ? 'Уже есть аккаунт?' : 'Впервые здесь?')

  return {
    linkText,
    authText,
    introText,
    submitText,
    switchPrompt
  }
}
