type Props = Record<string, unknown>

export function useSharedModalInstance() {
  const modalActive = ref(false)
  const modalComponent = shallowRef<Component>()
  const modalProps = shallowRef<Props>()

  function setModalComponent(component: Component) {
    modalComponent.value = component
  }

  function openModal(props?: Props) {
    modalProps.value = props
    modalActive.value = true
  }

  function closeModal() {
    modalActive.value = false
    modalProps.value = undefined
  }

  function toggleModal(props?: Props) {
    if (modalActive.value) {
      closeModal()
      return
    }

    openModal(props)
  }

  return {
    modalActive,
    modalComponent,
    modalProps,
    setModalComponent,
    openModal,
    closeModal,
    toggleModal
  }
}
