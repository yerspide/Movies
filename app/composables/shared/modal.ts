export function useSharedModal() {
  const active = ref(false)

  function open() {
    active.value = true
  }

  function close() {
    active.value = false
  }

  function toggle() {
    active.value = !active.value
  }

  return {
    active,
    open,
    close,
    toggle
  }
}
