import type { Pinia, Store } from 'pinia'
import { getActivePinia } from 'pinia'

interface ExtendedWithAllStores extends Pinia {
  _s: Map<string, Store>
}

export default defineNuxtPlugin(() => {
  function resetPiniaStores() {
    const pinia = getActivePinia() as ExtendedWithAllStores

    pinia._s.forEach(store => store.$reset())
  }

  return {
    provide: {
      resetPiniaStores
    }
  }
})
