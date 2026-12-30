import type { RouterConfig } from '@nuxt/schema'

export default <RouterConfig>{
  scrollBehavior(to, _, position) {
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }

    if (position) {
      return position
    }

    return {
      top: 0,
      behavior: 'smooth'
    }
  }
}
