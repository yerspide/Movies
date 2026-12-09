import { useEventListener } from '@vueuse/core'

import { setWidthProperties } from '~/utils/scroll'

export default defineNuxtPlugin(() => {
  onNuxtReady(() => {
    useEventListener(window, 'resize', setWidthProperties)

    setWidthProperties()
  })
})
